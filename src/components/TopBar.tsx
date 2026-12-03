import { RotateCw } from 'lucide-react';
import { HERO_COPY } from '../data/maintenanceDefaults';

interface TopBarProps {
  onRetry: () => void;
}

export function TopBar({ onRetry }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b-2 border-zinc-800 bg-[#090A0F]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#estado"
          className="font-display text-xl font-extrabold tracking-wide text-[#F4EFE4] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FCEE0A]"
        >
          Mantenimiento 302
        </a>

        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300"
        >
          <a
            href="#estado"
            className="hover:text-[#FCEE0A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FCEE0A]"
          >
            Estado
          </a>
          <a
            href="#laminas"
            className="hover:text-[#FCEE0A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FCEE0A]"
          >
            Detalles
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 bg-[#FCEE0A] px-4 py-2 text-xs font-bold tracking-wide text-[#090A0F] border-2 border-[#090A0F] hover:bg-[#ffe838] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCEE0A]"
          >
            <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{HERO_COPY.retryLabel}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
