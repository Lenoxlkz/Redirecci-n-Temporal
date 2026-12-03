import { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, RotateCw, SlidersHorizontal, Wrench } from 'lucide-react';
import heroIllustration from '../assets/images/manga_cyber_maintenance_hero_1796255705730.jpg';
import { MAINTENANCE_STAGES } from '../data/maintenanceDefaults';
import { MaintenanceContext } from '../types/maintenance';
import { formatCountdown } from '../utils/redirectContext';

interface MangaHeroPanelProps {
  context: MaintenanceContext;
  onRetry: () => void;
  onOpenConfig: () => void;
}

export function MangaHeroPanel({
  context,
  onRetry,
  onOpenConfig,
}: MangaHeroPanelProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (!context.etaTimestamp) return;
    setNowMs(Date.now());
    const interval = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(interval);
  }, [context.etaTimestamp]);

  const activeStage =
    MAINTENANCE_STAGES.find((stage) => stage.id === context.activePhase) ??
    MAINTENANCE_STAGES[1];

  const countdown = context.etaTimestamp
    ? formatCountdown(context.etaTimestamp, nowMs)
    : null;

  return (
    <section
      id="estado"
      className="relative border-b-2 border-zinc-800 manga-halftone"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Manga Narrative & Direct Notice Column */}
          <div className="flex flex-col justify-between gap-7 lg:col-span-7">
            <div className="space-y-5">
              {/* Unboxed Editorial Stamp Row */}
              <div className="flex flex-col items-start gap-2 text-xs font-mono sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <span className="inline-block bg-[#FCEE0A] px-2.5 py-1 font-bold text-[#090A0F] border border-[#090A0F]">
                  HTTP 302 · REDIRECCIÓN TEMPORAL
                </span>
                <span className="hidden sm:inline text-zinc-400" aria-hidden="true">
                  /
                </span>
                <span className="text-zinc-300 font-medium">
                  メンテナンス中 · En mantenimiento
                </span>
              </div>

              <h1
                className="font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-[#F4EFE4] sm:text-5xl lg:text-6xl"
                style={{ textWrap: 'balance' }}
              >
                {context.hasExplicitSite ? (
                  <>
                    <span className="text-[#FCEE0A] break-all">
                      {context.siteName}
                    </span>{' '}
                    está en mantenimiento temporal
                  </>
                ) : (
                  <>Sitio en mantenimiento hasta completar actualizaciones</>
                )}
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                {context.reason}
              </p>
            </div>

            {/* High-Contrast Manga Paper Specification Strip */}
            <div className="bg-[#F4EFE4] text-[#090A0F] border-2 border-[#090A0F] manga-shadow-yellow p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:gap-6">
                <div className="min-w-0">
                  <p className="font-mono text-xs font-bold text-zinc-600">
                    Sitio redirigido
                  </p>
                  <p className="mt-1 truncate font-display text-2xl font-extrabold text-[#090A0F]">
                    {context.siteName}
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-700">
                    {context.sourceLabel}
                  </p>
                </div>

                <div className="border-t border-zinc-300 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                  <p className="font-mono text-xs font-bold text-zinc-600">
                    Etapa actual
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-[#090A0F]">
                    {activeStage.stepNumber}. {activeStage.title}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#B8143B]">
                    Acceso pausado temporalmente
                  </p>
                </div>

                <div className="border-t border-zinc-300 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                  <p className="font-mono text-xs font-bold text-zinc-600">
                    Ventana estimada
                  </p>
                  {countdown && !countdown.expired ? (
                    <p
                      className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#090A0F]"
                      data-testid="eta-countdown"
                    >
                      {countdown.hours}:{countdown.minutes}:{countdown.seconds}
                    </p>
                  ) : (
                    <p className="mt-1 font-display text-2xl font-extrabold text-[#090A0F]">
                      {countdown?.expired ? 'Verificando retorno' : context.etaLabel}
                    </p>
                  )}
                  <p className="mt-0.5 text-xs text-zinc-700">
                    {countdown && !countdown.expired
                      ? `Objetivo: ${context.etaLabel}`
                      : 'Retorno automático al finalizar'}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Row */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              {context.returnUrl ? (
                <a
                  href={context.returnUrl}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#FCEE0A] px-6 py-3.5 text-sm font-bold text-[#090A0F] border-2 border-[#090A0F] manga-shadow-ink hover:bg-[#ffe838] active:translate-y-0.5 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCEE0A]"
                >
                  <span>Reintentar en {context.siteName}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={onRetry}
                  className="inline-flex items-center gap-2.5 bg-[#FCEE0A] px-6 py-3.5 text-sm font-bold text-[#090A0F] border-2 border-[#090A0F] manga-shadow-ink hover:bg-[#ffe838] active:translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCEE0A]"
                >
                  <RotateCw className="h-4 w-4" aria-hidden="true" />
                  <span>Comprobar disponibilidad</span>
                </button>
              )}

              <button
                type="button"
                onClick={onOpenConfig}
                className="inline-flex items-center gap-2 bg-[#131620] px-5 py-3.5 text-sm font-semibold text-[#F4EFE4] border-2 border-zinc-700 hover:border-[#FF2A5F] hover:text-[#FCEE0A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCEE0A]"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Configurar en mis sitios</span>
              </button>

              {context.contactHref && context.contactValue && (
                <a
                  href={context.contactHref}
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-zinc-300 underline decoration-zinc-600 underline-offset-4 hover:text-[#FCEE0A] hover:decoration-[#FCEE0A] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCEE0A]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Soporte: {context.contactValue}</span>
                </a>
              )}
            </div>
          </div>

          {/* Right Manga Art Panel Column */}
          <div className="lg:col-span-5 flex">
            <figure className="relative flex w-full flex-col overflow-hidden border-2 border-[#F4EFE4] bg-[#131620] manga-shadow-crimson">
              <div className="flex items-center justify-between border-b-2 border-[#F4EFE4] bg-[#090A0F] px-4 py-2.5 text-xs font-mono">
                <span className="font-bold text-[#FCEE0A]">
                  LÁMINA 01 · INTERVENCIÓN TÉCNICA
                </span>
                <span className="text-zinc-400">第302話</span>
              </div>

              <div className="relative flex-1 min-h-[280px] sm:min-h-[340px]">
                {!imgFailed ? (
                  <img
                    src={heroIllustration}
                    alt="Ilustración estilo manga cyberpunk de ingenieros actualizando un servidor bajo la lluvia"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="h-full w-full object-cover object-center lg:absolute lg:inset-0"
                  />
                ) : (
                  <div className="flex h-full min-h-[300px] w-full flex-col items-center justify-center bg-[#131620] manga-speedlines p-8 text-center">
                    <Wrench
                      className="h-12 w-12 text-[#FCEE0A]"
                      aria-hidden="true"
                    />
                    <p className="mt-4 font-display text-2xl font-bold text-[#F4EFE4]">
                      Actualización de infraestructura
                    </p>
                    <p className="mt-1 text-sm text-zinc-400">
                      Despliegue activo en progreso
                    </p>
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#090A0F]/95 via-[#090A0F]/60 to-transparent"
                  aria-hidden="true"
                />

                <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <div className="bg-[#090A0F]/90 border border-zinc-700 px-3.5 py-2.5">
                    <p className="font-mono text-xs font-bold text-[#FF2A5F]">
                      {activeStage.japaneseTag}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[#F4EFE4]">
                      {activeStage.description}
                    </p>
                  </div>
                </figcaption>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
