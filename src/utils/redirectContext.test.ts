import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRedirectDestinationUrl,
  extractHostname,
  formatCountdown,
  parseEtaInput,
  parseRedirectContext,
  sanitizeHttpUrl,
} from './redirectContext';

test('sanitizeHttpUrl accepts valid http and https URLs and normalizes domains', () => {
  assert.equal(sanitizeHttpUrl('https://tienda-akira.com/catalogo'), 'https://tienda-akira.com/catalogo');
  assert.equal(sanitizeHttpUrl('http://localhost:8080/test'), 'http://localhost:8080/test');
  assert.equal(sanitizeHttpUrl('mi-sitio.dev'), 'https://mi-sitio.dev/');
});

test('sanitizeHttpUrl rejects dangerous schemes and malformed strings', () => {
  assert.equal(sanitizeHttpUrl('javascript:alert(1)'), null);
  assert.equal(sanitizeHttpUrl('JAVASCRIPT:alert(document.cookie)'), null);
  assert.equal(sanitizeHttpUrl('data:text/html,<script>alert(1)</script>'), null);
  assert.equal(sanitizeHttpUrl('vbscript:msgbox(1)'), null);
  assert.equal(sanitizeHttpUrl('not a valid url'), null);
});

test('parseRedirectContext reads explicit parameters and falls back safely', () => {
  const fixedNow = Date.UTC(2026, 11, 2, 12, 0, 0);
  const ctx = parseRedirectContext(
    '?site=portal.kuro.dev&return=https://portal.kuro.dev/panel&eta=30m&phase=verify&reason=Ajuste%20de%20rutas',
    '',
    fixedNow
  );

  assert.equal(ctx.siteName, 'portal.kuro.dev');
  assert.equal(ctx.hasExplicitSite, true);
  assert.equal(ctx.returnUrl, 'https://portal.kuro.dev/panel');
  assert.equal(ctx.activePhase, 'verify');
  assert.equal(ctx.etaMinutes, 30);
  assert.equal(ctx.etaLabel, '~30 minutos');
  assert.equal(ctx.reason, 'Ajuste de rutas');
});

test('parseRedirectContext rejects unsafe return URL even when site is valid', () => {
  const ctx = parseRedirectContext(
    '?site=seguro.dev&return=javascript:alert(1)',
    ''
  );
  assert.equal(ctx.siteName, 'seguro.dev');
  assert.equal(ctx.returnUrl, null);
});

test('parseRedirectContext uses referrer when no explicit site param exists', () => {
  const ctx = parseRedirectContext('', 'https://blog.ejemplo.org/articulo/12');
  assert.equal(ctx.siteName, 'blog.ejemplo.org');
  assert.equal(ctx.hasExplicitSite, true);
  assert.equal(ctx.returnUrl, 'https://blog.ejemplo.org/articulo/12');
});

test('parseEtaInput parses minutes, hours, and future ISO dates', () => {
  const fixedNow = Date.UTC(2026, 11, 2, 12, 0, 0);
  assert.equal(parseEtaInput('1h30m', fixedNow).etaMinutes, 90);
  assert.equal(parseEtaInput('1h30m', fixedNow).etaLabel, '~1 h 30 min');
  assert.equal(parseEtaInput('2h', fixedNow).etaLabel, '~2 horas');

  const futureIso = new Date(fixedNow + 45 * 60 * 1000).toISOString();
  assert.equal(parseEtaInput(futureIso, fixedNow).etaMinutes, 45);
});

test('formatCountdown pads tabular digits and detects expiration', () => {
  const now = 1_000_000;
  const target = now + (1 * 3600 + 5 * 60 + 9) * 1000;
  assert.deepEqual(formatCountdown(target, now), {
    hours: '01',
    minutes: '05',
    seconds: '09',
    expired: false,
  });
  assert.deepEqual(formatCountdown(now - 500, now), {
    hours: '00',
    minutes: '00',
    seconds: '00',
    expired: true,
  });
});

test('buildRedirectDestinationUrl creates clean multi-site query links', () => {
  const built = buildRedirectDestinationUrl('https://user.github.io/302/', {
    site: 'app.demo.dev',
    returnUrl: 'https://app.demo.dev',
    phase: 'verify',
    eta: '20m',
    reason: 'Actualizando API',
  });
  const parsed = new URL(built);
  assert.equal(parsed.searchParams.get('site'), 'app.demo.dev');
  assert.equal(parsed.searchParams.get('return'), 'https://app.demo.dev/');
  assert.equal(parsed.searchParams.get('phase'), 'verify');
  assert.equal(parsed.searchParams.get('eta'), '20m');
  assert.equal(parsed.searchParams.get('reason'), 'Actualizando API');
  assert.equal(extractHostname('https://sub.demo.dev:8443/home'), 'sub.demo.dev:8443');
});
