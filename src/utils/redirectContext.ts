import {
  MaintenanceContext,
  MaintenancePhaseId,
  RedirectUrlOptions,
} from '../types/maintenance';

const VALID_PHASES: readonly MaintenancePhaseId[] = [
  'prepare',
  'deploy',
  'verify',
  'restore',
];

const DEFAULT_REASON =
  'Estamos aplicando actualizaciones técnicas y ajustes de rendimiento. El servicio volverá a estar disponible en cuanto finalice la intervención.';

const DOMAIN_ONLY_REGEX = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+(?::\d{1,5})?(?:\/[^\s]*)?$/i;
const SIMPLE_EMAIL_REGEX = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;

function sanitizeText(raw: string | null | undefined, maxLength: number): string {
  if (!raw) return '';
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLength);
}

/**
 * Validates that a return URL uses strictly http: or https: protocols.
 * Rejects javascript:, data:, vbscript:, file:, or malformed values.
 */
export function sanitizeHttpUrl(raw: string | null | undefined): string | null {
  const cleaned = sanitizeText(raw, 512);
  if (!cleaned) return null;

  // Reject explicit non-http(s) schemes before any normalization
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(cleaned) && !/^https?:\/\//i.test(cleaned)) {
    return null;
  }

  const candidate = /^https?:\/\//i.test(cleaned)
    ? cleaned
    : DOMAIN_ONLY_REGEX.test(cleaned)
      ? `https://${cleaned}`
      : '';

  if (!candidate) return null;

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    if (!parsed.hostname || parsed.hostname.includes('..')) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

export function extractHostname(raw: string | null | undefined): string | null {
  const cleaned = sanitizeText(raw, 160);
  if (!cleaned) return null;

  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(cleaned)) {
    const safeUrl = sanitizeHttpUrl(cleaned);
    if (!safeUrl) return null;
    try {
      return new URL(safeUrl).host.slice(0, 80);
    } catch {
      return null;
    }
  }

  // Plain label or domain name provided via ?site=
  const normalized = cleaned.replace(/^\/+|\/+$/g, '').slice(0, 80);
  return normalized || null;
}

export function parsePhaseId(raw: string | null | undefined): MaintenancePhaseId {
  const cleaned = sanitizeText(raw, 24).toLowerCase();
  if ((VALID_PHASES as readonly string[]).includes(cleaned)) {
    return cleaned as MaintenancePhaseId;
  }
  return 'deploy';
}

export function parseEtaInput(
  raw: string | null | undefined,
  nowMs: number = Date.now()
): { etaMinutes: number | null; etaTimestamp: number | null; etaLabel: string } {
  const cleaned = sanitizeText(raw, 64);
  if (!cleaned) {
    return {
      etaMinutes: null,
      etaTimestamp: null,
      etaLabel: 'Hasta completar las actualizaciones',
    };
  }

  // Format: "45", "45m", "45 min", "2h", "1h30m"
  const hoursMinutesMatch = cleaned.match(
    /^(?:(\d{1,3})\s*h(?:\s*(\d{1,2})\s*m(?:in)?)?|(\d{1,4})\s*m(?:in)?|(\d{1,4}))$/i
  );

  if (hoursMinutesMatch) {
    const hours = hoursMinutesMatch[1] ? Number(hoursMinutesMatch[1]) : 0;
    const minsFromHm = hoursMinutesMatch[2] ? Number(hoursMinutesMatch[2]) : 0;
    const minsOnly = hoursMinutesMatch[3]
      ? Number(hoursMinutesMatch[3])
      : hoursMinutesMatch[4]
        ? Number(hoursMinutesMatch[4])
        : 0;

    const totalMinutes = hours * 60 + minsFromHm + minsOnly;
    if (Number.isFinite(totalMinutes) && totalMinutes > 0 && totalMinutes <= 10080) {
      const hPart = Math.floor(totalMinutes / 60);
      const mPart = totalMinutes % 60;
      const label =
        hPart > 0 && mPart > 0
          ? `~${hPart} h ${mPart} min`
          : hPart > 0
            ? `~${hPart} ${hPart === 1 ? 'hora' : 'horas'}`
            : `~${mPart} minutos`;

      return {
        etaMinutes: totalMinutes,
        etaTimestamp: nowMs + totalMinutes * 60 * 1000,
        etaLabel: label,
      };
    }
  }

  // ISO timestamp or epoch
  const parsedDate = Date.parse(cleaned);
  if (!Number.isNaN(parsedDate) && parsedDate > nowMs) {
    const diffMinutes = Math.max(1, Math.round((parsedDate - nowMs) / 60000));
    const hPart = Math.floor(diffMinutes / 60);
    const mPart = diffMinutes % 60;
    const label =
      hPart > 0 && mPart > 0
        ? `~${hPart} h ${mPart} min`
        : hPart > 0
          ? `~${hPart} ${hPart === 1 ? 'hora' : 'horas'}`
          : `~${mPart} minutos`;

    return {
      etaMinutes: diffMinutes,
      etaTimestamp: parsedDate,
      etaLabel: label,
    };
  }

  return {
    etaMinutes: null,
    etaTimestamp: null,
    etaLabel: 'Hasta completar las actualizaciones',
  };
}

export function sanitizeContact(
  raw: string | null | undefined
): { contactValue: string | null; contactHref: string | null } {
  const cleaned = sanitizeText(raw, 120);
  if (!cleaned) {
    return { contactValue: null, contactHref: null };
  }

  if (SIMPLE_EMAIL_REGEX.test(cleaned)) {
    return {
      contactValue: cleaned,
      contactHref: `mailto:${cleaned}`,
    };
  }

  const safeUrl = sanitizeHttpUrl(cleaned);
  if (safeUrl) {
    return {
      contactValue: extractHostname(safeUrl) ?? safeUrl,
      contactHref: safeUrl,
    };
  }

  return { contactValue: null, contactHref: null };
}

export function parseRedirectContext(
  search: string,
  referrer: string = '',
  nowMs: number = Date.now()
): MaintenanceContext {
  const params = new URLSearchParams(search.startsWith('?') ? search.slice(1) : search);

  const explicitSiteRaw =
    params.get('site') ??
    params.get('from') ??
    params.get('origin') ??
    params.get('domain');

  const explicitSite = extractHostname(explicitSiteRaw);
  const referrerHost = extractHostname(referrer);

  const siteName = explicitSite ?? referrerHost ?? 'Este sitio web';
  const hasExplicitSite = Boolean(explicitSite ?? referrerHost);
  const sourceLabel = explicitSite
    ? 'Origen indicado por parámetro 302'
    : referrerHost
      ? 'Origen detectado por referencia'
      : 'Aviso unificado de mantenimiento';

  const rawReturn = params.get('return') ?? params.get('back') ?? params.get('url');
  const hasExplicitReturn = rawReturn !== null && rawReturn.trim() !== '';
  const fallbackReturnFromSite =
    explicitSiteRaw && DOMAIN_ONLY_REGEX.test(explicitSiteRaw.trim())
      ? sanitizeHttpUrl(explicitSiteRaw)
      : null;

  const returnUrl = hasExplicitReturn
    ? sanitizeHttpUrl(rawReturn)
    : fallbackReturnFromSite ?? sanitizeHttpUrl(referrer);

  const customReason = sanitizeText(params.get('reason') ?? params.get('msg'), 240);
  const reason = customReason || DEFAULT_REASON;

  const etaData = parseEtaInput(params.get('eta') ?? params.get('until'), nowMs);
  const activePhase = parsePhaseId(params.get('phase'));
  const contact = sanitizeContact(params.get('contact'));

  return {
    siteName,
    hasExplicitSite,
    sourceLabel,
    returnUrl,
    reason,
    etaMinutes: etaData.etaMinutes,
    etaTimestamp: etaData.etaTimestamp,
    etaLabel: etaData.etaLabel,
    activePhase,
    contactValue: contact.contactValue,
    contactHref: contact.contactHref,
  };
}

export function formatCountdown(
  targetTimestamp: number,
  nowMs: number
): { hours: string; minutes: string; seconds: string; expired: boolean } {
  const diffMs = Math.max(0, targetTimestamp - nowMs);
  if (diffMs <= 0) {
    return { hours: '00', minutes: '00', seconds: '00', expired: true };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;

  return {
    hours: String(h).padStart(2, '0'),
    minutes: String(m).padStart(2, '0'),
    seconds: String(s).padStart(2, '0'),
    expired: false,
  };
}

export function buildRedirectDestinationUrl(
  baseUrl: string,
  options: RedirectUrlOptions
): string {
  const cleanBase = baseUrl.trim() || 'https://tu-usuario.github.io/mantenimiento-302/';
  let url: URL;
  try {
    url = new URL(cleanBase);
  } catch {
    url = new URL('https://tu-usuario.github.io/mantenimiento-302/');
  }

  // Clear existing redirect parameters before applying new ones
  ['site', 'from', 'origin', 'domain', 'return', 'back', 'url', 'phase', 'eta', 'until', 'reason', 'msg', 'contact'].forEach(
    (key) => url.searchParams.delete(key)
  );

  const site = sanitizeText(options.site, 80);
  const returnUrl = sanitizeHttpUrl(options.returnUrl);
  const eta = sanitizeText(options.eta, 40);
  const reason = sanitizeText(options.reason, 240);
  const contact = sanitizeText(options.contact, 120);

  if (site) url.searchParams.set('site', site);
  if (returnUrl) url.searchParams.set('return', returnUrl);
  if (options.phase && options.phase !== 'deploy') {
    url.searchParams.set('phase', options.phase);
  } else if (options.phase === 'deploy' && site) {
    url.searchParams.set('phase', 'deploy');
  }
  if (eta) url.searchParams.set('eta', eta);
  if (reason && reason !== DEFAULT_REASON) url.searchParams.set('reason', reason);
  if (contact) url.searchParams.set('contact', contact);

  return url.toString();
}
