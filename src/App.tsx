import { useCallback } from 'react';
import { Footer } from './components/Footer';
import { MangaHeroPanel } from './components/MangaHeroPanel';
import { MangaPanelsGrid } from './components/MangaPanelsGrid';
import { TopBar } from './components/TopBar';
import { getSafeRetryTarget } from './utils/retryNavigation';

export default function App() {
  const handleRetry = useCallback(() => {
    const target = getSafeRetryTarget(
      document.referrer,
      window.location.origin
    );
    if (target) {
      window.location.assign(target);
    } else {
      window.location.reload();
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#090A0F] text-[#F4EFE4]">
      <TopBar onRetry={handleRetry} />

      <main className="flex-1">
        <MangaHeroPanel onRetry={handleRetry} />
        <MangaPanelsGrid />
      </main>

      <Footer />
    </div>
  );
}
