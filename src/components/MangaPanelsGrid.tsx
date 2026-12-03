import { useState } from 'react';
import { ShieldCheck, Wrench } from 'lucide-react';
import heroIllustration from '../assets/images/manga_cyber_maintenance_hero_1796255705730.jpg';
import spotIllustration from '../assets/images/manga_cyber_terminal_spot_1796255705724.jpg';
import { LEFT_MANGA_PANEL, RIGHT_MANGA_PANEL } from '../data/maintenanceDefaults';

export function MangaPanelsGrid() {
  const [leftFailed, setLeftFailed] = useState(false);
  const [rightFailed, setRightFailed] = useState(false);

  return (
    <section
      id="laminas"
      aria-label="Detalles visuales del mantenimiento"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:items-stretch">
        {/* Left Panel: LÁMINA 01 · INTERVENCIÓN TÉCNICA */}
        <figure className="flex flex-col overflow-hidden border-2 border-[#F4EFE4] bg-[#131620] manga-shadow-crimson">
          <div className="flex items-center justify-between gap-4 border-b-2 border-[#F4EFE4] bg-[#090A0F] px-4 py-2.5 text-xs font-mono">
            <span className="font-bold text-[#FCEE0A]">
              {LEFT_MANGA_PANEL.headerLeft}
            </span>
            <span className="text-zinc-400 shrink-0">
              {LEFT_MANGA_PANEL.headerRight}
            </span>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090A0F]">
            {!leftFailed ? (
              <img
                src={heroIllustration}
                alt={LEFT_MANGA_PANEL.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setLeftFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#131620] manga-speedlines p-8 text-center">
                <Wrench
                  className="h-12 w-12 text-[#FCEE0A]"
                  aria-hidden="true"
                />
                <p className="mt-4 font-display text-2xl font-bold text-[#F4EFE4]">
                  Actualización de infraestructura
                </p>
              </div>
            )}
          </div>

          <figcaption className="flex flex-1 flex-col justify-center border-t-2 border-[#F4EFE4] bg-[#090A0F] p-5">
            <p className="font-mono text-xs font-bold text-[#FF2A5F]">
              {LEFT_MANGA_PANEL.captionTitle}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[#F4EFE4]">
              {LEFT_MANGA_PANEL.captionBody}
            </p>
          </figcaption>
        </figure>

        {/* Right Panel: PROTOCOLO HTTP 302 */}
        <figure className="flex flex-col overflow-hidden border-2 border-[#090A0F] bg-[#F4EFE4] text-[#090A0F] manga-shadow-yellow">
          <div className="flex items-center justify-between gap-4 border-b-2 border-[#090A0F] bg-[#FCEE0A] px-4 py-2.5 text-xs font-mono font-bold">
            <span>{RIGHT_MANGA_PANEL.headerLeft}</span>
            <span className="shrink-0">{RIGHT_MANGA_PANEL.headerRight}</span>
          </div>

          <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#131620]">
            {!rightFailed ? (
              <img
                src={spotIllustration}
                alt={RIGHT_MANGA_PANEL.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setRightFailed(true)}
                className="h-full w-full object-cover object-center"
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

          <figcaption className="flex flex-1 flex-col justify-center border-t-2 border-[#090A0F] p-5 text-sm leading-relaxed text-zinc-800 manga-halftone-dark">
            <p className="font-mono text-xs font-bold text-[#090A0F]">
              {RIGHT_MANGA_PANEL.captionTitle}
            </p>
            <p className="mt-1.5 font-medium text-[#090A0F]">
              {RIGHT_MANGA_PANEL.captionBody}
            </p>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
