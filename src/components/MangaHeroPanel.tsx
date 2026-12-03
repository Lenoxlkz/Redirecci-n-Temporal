import { RotateCw } from 'lucide-react';
import { ESSENTIAL_ITEMS, HERO_COPY } from '../data/maintenanceDefaults';

interface MangaHeroPanelProps {
  onRetry: () => void;
}

export function MangaHeroPanel({ onRetry }: MangaHeroPanelProps) {
  return (
    <section
      id="estado"
      className="relative border-b-2 border-zinc-800 manga-halftone"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="max-w-4xl space-y-6">
          {/* Editorial Manga Stamp Row */}
          <div className="flex flex-col items-start gap-2 text-xs font-mono sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <span className="inline-block bg-[#FCEE0A] px-2.5 py-1 font-bold text-[#090A0F] border border-[#090A0F]">
              {HERO_COPY.stampCode}
            </span>
            <span className="hidden sm:inline text-zinc-400" aria-hidden="true">
              /
            </span>
            <span className="text-zinc-300 font-medium">
              {HERO_COPY.stampJapanese}
            </span>
          </div>

          <h1
            className="font-display text-4xl font-extrabold leading-[0.98] tracking-tight text-[#F4EFE4] sm:text-5xl lg:text-6xl"
            style={{ textWrap: 'balance' }}
          >
            {HERO_COPY.title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            {HERO_COPY.subtitle}
          </p>
        </div>

        {/* Two Essential Points + Retry Action */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {ESSENTIAL_ITEMS.map((item) => (
            <article
              key={item.number}
              className="border-2 border-[#090A0F] bg-[#F4EFE4] p-6 text-[#090A0F] manga-shadow-yellow"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs font-bold text-[#B8143B] tabular-nums">
                  {item.number}
                </span>
                <h2 className="font-display text-2xl font-extrabold text-[#090A0F]">
                  {item.title}
                </h2>
              </div>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-800 sm:text-base">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex items-center">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2.5 bg-[#FCEE0A] px-6 py-3.5 text-sm font-bold text-[#090A0F] border-2 border-[#090A0F] manga-shadow-ink hover:bg-[#ffe838] active:translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCEE0A]"
          >
            <RotateCw className="h-4 w-4" aria-hidden="true" />
            <span>{HERO_COPY.retryLabel}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
