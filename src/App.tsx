import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { MaintenanceBreakdown } from './components/MaintenanceBreakdown';
import { MangaHeroPanel } from './components/MangaHeroPanel';
import { TopBar } from './components/TopBar';
import { MaintenanceContext } from './types/maintenance';
import { parseRedirectContext } from './utils/redirectContext';

function readInitialContext(): MaintenanceContext {
  if (typeof window === 'undefined') {
    return parseRedirectContext('');
  }
  return parseRedirectContext(window.location.search, document.referrer);
}

export default function App() {
  const [context, setContext] = useState<MaintenanceContext>(() =>
    readInitialContext()
  );

  useEffect(() => {
    document.title = context.hasExplicitSite
      ? `${context.siteName} · En Mantenimiento (302)`
      : 'Redirección 302 · Mantenimiento';
  }, [context.hasExplicitSite, context.siteName]);

  useEffect(() => {
    const handlePopState = () => {
      setContext(
        parseRedirectContext(window.location.search, document.referrer)
      );
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleRetry = useCallback(() => {
    if (context.returnUrl) {
      window.location.assign(context.returnUrl);
    } else {
      window.location.reload();
    }
  }, [context.returnUrl]);

  return (
    <div
      className="min-h-screen flex flex-col bg-[#090A0F] text-[#F4EFE4]"
      data-active-phase={context.activePhase}
    >
      <TopBar returnUrl={context.returnUrl} onRetry={handleRetry} />

      <main className="flex-1">
        <MangaHeroPanel context={context} onRetry={handleRetry} />
        <MaintenanceBreakdown
          activePhase={context.activePhase}
          siteName={context.siteName}
        />
      </main>

      <Footer />
    </div>
  );
}
