import { useEffect, useState } from 'react';
import { Check, Copy, RotateCcw, X } from 'lucide-react';
import {
  MAINTENANCE_STAGES,
  SAMPLE_SITE_PRESETS,
  SERVER_FORMAT_OPTIONS,
} from '../data/maintenanceDefaults';
import {
  MaintenanceContext,
  MaintenancePhaseId,
  ServerFormat,
} from '../types/maintenance';
import { buildRedirectDestinationUrl } from '../utils/redirectContext';
import { generateServerSnippet } from '../utils/serverSnippets';

interface RedirectConfigDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentContext: MaintenanceContext;
  onApplyPreview: (queryString: string) => void;
  onResetPreview: () => void;
}

export function RedirectConfigDrawer({
  isOpen,
  onClose,
  currentContext,
  onApplyPreview,
  onResetPreview,
}: RedirectConfigDrawerProps) {
  const defaultBaseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://tu-usuario.github.io/mantenimiento-302/';

  const [baseUrl, setBaseUrl] = useState(defaultBaseUrl);
  const [site, setSite] = useState(
    currentContext.hasExplicitSite ? currentContext.siteName : 'mi-sitio.com'
  );
  const [returnUrl, setReturnUrl] = useState(
    currentContext.returnUrl ?? 'https://mi-sitio.com'
  );
  const [phase, setPhase] = useState<MaintenancePhaseId>(
    currentContext.activePhase
  );
  const [eta, setEta] = useState(
    currentContext.etaMinutes ? `${currentContext.etaMinutes}m` : '30m'
  );
  const [reason, setReason] = useState(currentContext.reason);
  const [serverFormat, setServerFormat] = useState<ServerFormat>('nginx');
  const [copiedTarget, setCopiedTarget] = useState<'url' | 'code' | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const destinationUrl = buildRedirectDestinationUrl(baseUrl, {
    site,
    returnUrl,
    phase,
    eta,
    reason,
  });

  const snippet = generateServerSnippet(serverFormat, destinationUrl, site);

  const handleCopy = async (text: string, target: 'url' | 'code') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTarget(target);
      window.setTimeout(() => setCopiedTarget(null), 2000);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  const handleApply = () => {
    const parsed = new URL(destinationUrl);
    onApplyPreview(parsed.search);
    onClose();
  };

  const handlePresetClick = (presetIndex: number) => {
    const preset = SAMPLE_SITE_PRESETS[presetIndex];
    if (!preset) return;
    setSite(preset.site);
    setReturnUrl(preset.returnUrl);
    setPhase(preset.phase);
    setEta(preset.eta);
    setReason(preset.reason);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-xs"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="config-drawer-title"
        onClick={(e) => e.stopPropagation()}
        className="flex h-full w-full max-w-2xl flex-col border-l-2 border-[#FCEE0A] bg-[#0B0D14] text-[#F4EFE4] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b-2 border-zinc-800 bg-[#0B0D14] px-6 py-4">
          <div>
            <p className="font-mono text-xs font-bold text-[#FCEE0A]">
              USO EN MÚLTIPLES SITIOS · HTTP 302
            </p>
            <h2
              id="config-drawer-title"
              className="font-display text-2xl font-extrabold text-[#F4EFE4]"
            >
              Generador de redirección 302
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de configuración 302"
            className="inline-flex h-10 w-10 items-center justify-center border-2 border-zinc-700 bg-[#131620] text-[#F4EFE4] hover:border-[#FCEE0A] hover:text-[#FCEE0A] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCEE0A]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-7 p-6">
          {/* Quick Presets */}
          <div>
            <p className="text-xs font-semibold text-zinc-400">
              Probar perfiles de ejemplo
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SAMPLE_SITE_PRESETS.map((preset, index) => (
                <button
                  key={preset.site}
                  type="button"
                  onClick={() => handlePresetClick(index)}
                  className="border border-zinc-700 bg-[#131620] px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:border-[#FCEE0A] hover:text-[#FCEE0A] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label
                htmlFor="cfg-base-url"
                className="block text-xs font-semibold text-zinc-300"
              >
                URL pública de esta página (tu GitHub Pages)
              </label>
              <input
                id="cfg-base-url"
                type="url"
                value={baseUrl}
                onChange={(e) => setBaseUrl(e.target.value)}
                className="mt-1.5 w-full border-2 border-zinc-700 bg-[#131620] px-3 py-2 font-mono text-xs text-[#F4EFE4] focus:border-[#FCEE0A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-site"
                className="block text-xs font-semibold text-zinc-300"
              >
                Sitio en pruebas (?site=)
              </label>
              <input
                id="cfg-site"
                type="text"
                value={site}
                onChange={(e) => setSite(e.target.value)}
                placeholder="mi-proyecto.com"
                className="mt-1.5 w-full border-2 border-zinc-700 bg-[#131620] px-3 py-2 text-sm text-[#F4EFE4] focus:border-[#FCEE0A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-return"
                className="block text-xs font-semibold text-zinc-300"
              >
                URL de retorno (?return=)
              </label>
              <input
                id="cfg-return"
                type="url"
                value={returnUrl}
                onChange={(e) => setReturnUrl(e.target.value)}
                placeholder="https://mi-proyecto.com"
                className="mt-1.5 w-full border-2 border-zinc-700 bg-[#131620] px-3 py-2 text-sm text-[#F4EFE4] focus:border-[#FCEE0A] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="cfg-phase"
                className="block text-xs font-semibold text-zinc-300"
              >
                Etapa actual (?phase=)
              </label>
              <select
                id="cfg-phase"
                value={phase}
                onChange={(e) => setPhase(e.target.value as MaintenancePhaseId)}
                className="mt-1.5 w-full border-2 border-zinc-700 bg-[#131620] px-3 py-2 text-sm text-[#F4EFE4] focus:border-[#FCEE0A] focus:outline-none"
              >
                {MAINTENANCE_STAGES.map((stage) => (
                  <option key={stage.id} value={stage.id}>
                    {stage.stepNumber}. {stage.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="cfg-eta"
                className="block text-xs font-semibold text-zinc-300"
              >
                Tiempo estimado (?eta=)
              </label>
              <input
                id="cfg-eta"
                type="text"
                value={eta}
                onChange={(e) => setEta(e.target.value)}
                placeholder="30m, 1h30m o fecha ISO"
                className="mt-1.5 w-full border-2 border-zinc-700 bg-[#131620] px-3 py-2 text-sm text-[#F4EFE4] focus:border-[#FCEE0A] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="cfg-reason"
                className="block text-xs font-semibold text-zinc-300"
              >
                Mensaje directo para el visitante (?reason=)
              </label>
              <textarea
                id="cfg-reason"
                rows={2}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className="mt-1.5 w-full border-2 border-zinc-700 bg-[#131620] px-3 py-2 text-sm text-[#F4EFE4] focus:border-[#FCEE0A] focus:outline-none"
              />
            </div>
          </div>

          {/* Live Preview Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleApply}
              className="bg-[#FCEE0A] px-5 py-2.5 text-xs font-bold text-[#090A0F] border-2 border-[#090A0F] hover:bg-[#ffe838] transition-colors cursor-pointer whitespace-nowrap"
            >
              Aplicar vista previa
            </button>
            <button
              type="button"
              onClick={() => {
                onResetPreview();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 border-2 border-zinc-700 bg-[#131620] px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-zinc-500 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restablecer vista base</span>
            </button>
          </div>

          {/* Generated URL Box */}
          <div className="border-2 border-zinc-800 bg-[#131620] p-4 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-[#FCEE0A]">
                URL de destino 302 generada
              </span>
              <button
                type="button"
                onClick={() => handleCopy(destinationUrl, 'url')}
                className="inline-flex items-center gap-1.5 border border-zinc-600 px-2.5 py-1 text-xs font-semibold text-[#F4EFE4] hover:border-[#FCEE0A] hover:text-[#FCEE0A] cursor-pointer whitespace-nowrap"
              >
                {copiedTarget === 'url' ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copiar enlace</span>
                  </>
                )}
              </button>
            </div>
            <p className="break-all font-mono text-xs leading-relaxed text-zinc-300">
              {destinationUrl}
            </p>
          </div>

          {/* Server 302 Snippets */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-xl font-bold text-[#F4EFE4]">
                Reglas HTTP 302 por plataforma
              </p>
              <div className="flex flex-wrap gap-1" role="tablist" aria-label="Plataforma de servidor">
                {SERVER_FORMAT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={serverFormat === opt.id}
                    onClick={() => setServerFormat(opt.id)}
                    className={`px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      serverFormat === opt.id
                        ? 'bg-[#FF2A5F] text-white'
                        : 'bg-[#131620] text-zinc-300 border border-zinc-700 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border-2 border-zinc-800 bg-[#08090D]">
              <div className="flex items-center justify-between gap-3 border-b border-zinc-800 px-4 py-2.5">
                <span className="font-mono text-xs text-zinc-400 truncate">
                  {snippet.title} · {snippet.filename}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(snippet.code, 'code')}
                  className="inline-flex items-center gap-1.5 border border-zinc-700 px-2.5 py-1 text-xs font-semibold text-zinc-200 hover:border-[#FCEE0A] hover:text-[#FCEE0A] cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedTarget === 'code' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar regla</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-zinc-200">
                <code>{snippet.code}</code>
              </pre>
              <p className="border-t border-zinc-800 bg-[#11131B] px-4 py-2.5 text-xs text-zinc-400">
                {snippet.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
