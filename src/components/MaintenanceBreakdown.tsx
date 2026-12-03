import { useState } from 'react';
import { Check, Clock, ShieldCheck } from 'lucide-react';
import spotIllustration from '../assets/images/manga_cyber_terminal_spot_1796255705724.jpg';
import {
  MAINTENANCE_STAGES,
  REASSURANCE_FACTS,
} from '../data/maintenanceDefaults';
import { MaintenancePhaseId } from '../types/maintenance';

interface MaintenanceBreakdownProps {
  activePhase: MaintenancePhaseId;
  siteName: string;
}

const PHASE_ORDER: readonly MaintenancePhaseId[] = [
  'prepare',
  'deploy',
  'verify',
  'restore',
];

export function MaintenanceBreakdown({
  activePhase,
  siteName,
}: MaintenanceBreakdownProps) {
  const [spotImgFailed, setSpotImgFailed] = useState(false);
  const activeIndex = PHASE_ORDER.indexOf(activePhase);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 space-y-16">
      {/* Section 01: Update Phases */}
      <section id="fases" aria-labelledby="heading-fases">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between border-b-2 border-zinc-800 pb-5">
          <div>
            <p className="font-mono text-xs font-bold text-[#FF2A5F]">
              01. Secuencia de mantenimiento
            </p>
            <h2
              id="heading-fases"
              className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#F4EFE4] sm:text-4xl"
            >
              Qué está ocurriendo en {siteName}
            </h2>
          </div>
          <p className="max-w-md text-sm text-zinc-400">
            Seguimiento directo de las cuatro etapas antes de retirar la redirección temporal 302.
          </p>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {MAINTENANCE_STAGES.map((stage, index) => {
            const isCompleted = index < activeIndex;
            const isCurrent = index === activeIndex;

            const statusText = isCompleted
              ? 'Completado'
              : isCurrent
                ? 'En curso'
                : 'Pendiente';

            return (
              <li
                key={stage.id}
                data-phase-state={
                  isCompleted ? 'completed' : isCurrent ? 'active' : 'pending'
                }
                className={`relative flex flex-col justify-between border-2 p-5 transition-colors ${
                  isCurrent
                    ? 'border-[#FCEE0A] bg-[#161925] manga-shadow-yellow'
                    : isCompleted
                      ? 'border-zinc-700 bg-[#11131B]'
                      : 'border-zinc-800 bg-[#0D0F16] opacity-85'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-mono">
                    <span
                      className={`font-bold ${
                        isCurrent
                          ? 'text-[#FCEE0A]'
                          : isCompleted
                            ? 'text-zinc-300'
                            : 'text-zinc-500'
                      }`}
                    >
                      {stage.stepNumber} · {stage.japaneseTag}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-bold ${
                        isCurrent
                          ? 'text-[#FCEE0A]'
                          : isCompleted
                            ? 'text-emerald-400'
                            : 'text-zinc-500'
                      }`}
                    >
                      {isCompleted && (
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      {isCurrent && (
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                      <span>{statusText}</span>
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold text-[#F4EFE4]">
                    {stage.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {stage.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      {/* Section 02: Direct 302 Visitor Clarification */}
      <section id="aviso-302" aria-labelledby="heading-aviso-302">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Manga Terminal Graphic */}
          <div className="lg:col-span-4 flex">
            <figure className="flex w-full flex-col border-2 border-[#090A0F] bg-[#F4EFE4] text-[#090A0F] manga-shadow-ink">
              <div className="flex items-center justify-between border-b-2 border-[#090A0F] bg-[#FCEE0A] px-4 py-2 text-xs font-mono font-bold">
                <span>PROTOCOLO HTTP 302</span>
                <span>FOUND · TEMPORAL</span>
              </div>

              <div className="relative flex-1 min-h-[260px] w-full overflow-hidden bg-[#131620]">
                {!spotImgFailed ? (
                  <img
                    src={spotIllustration}
                    alt="Ilustración manga de mano cibernética conectando un cable amarillo de alta tensión a un terminal de servidor"
                    referrerPolicy="no-referrer"
                    onError={() => setSpotImgFailed(true)}
                    className="h-full w-full object-cover lg:absolute lg:inset-0"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#F4EFE4]">
                    <ShieldCheck
                      className="h-12 w-12 text-[#FCEE0A]"
                      aria-hidden="true"
                    />
                    <p className="mt-3 font-display text-xl font-bold">
                      Enlace original protegido
                    </p>
                  </div>
                )}
              </div>

              <figcaption className="border-t-2 border-[#090A0F] p-4 text-xs font-medium leading-relaxed text-zinc-800 manga-halftone-dark">
                <p>
                  La respuesta 302 indica al navegador que el destino habitual volverá a estar activo en cuanto concluyan las pruebas.
                </p>
                <p className="mt-2 font-mono text-[11px] font-bold text-[#090A0F]">
                  SIN CACHÉ PERMANENTE · RUTA PRESERVADA
                </p>
              </figcaption>
            </figure>
          </div>

          {/* Right Direct Explanation Blocks */}
          <div className="lg:col-span-8 flex flex-col justify-between gap-6">
            <div className="border-b-2 border-zinc-800 pb-4">
              <p className="font-mono text-xs font-bold text-[#FCEE0A]">
                02. Información para visitantes
              </p>
              <h2
                id="heading-aviso-302"
                className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#F4EFE4] sm:text-4xl"
              >
                Por qué ves esta página en lugar de {siteName}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {REASSURANCE_FACTS.map((fact, idx) => (
                <article
                  key={fact.title}
                  className="border-2 border-zinc-800 bg-[#131620] p-5 sm:p-6 hover:border-zinc-600 transition-colors"
                >
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-bold text-[#FF2A5F] tabular-nums">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-[#F4EFE4]">
                      {fact.title}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300 sm:text-base">
                    {fact.summary}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
