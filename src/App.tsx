import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { INITIAL_GARMENTS, RAIL_ITEMS, type GarmentItem } from './data/garments';
import { howlxAudio } from './audio/howlxAudio';
import { ClothingRailHero, type RailGarmentItem } from './components/ClothingRailHero';
import { AudioConsole } from './components/AudioConsole';
import { ArchiveGrid } from './components/ArchiveGrid';
import { StudioVault } from './components/StudioVault';
import { GarmentModal } from './components/GarmentModal';
import { LogoStudioModal } from './components/LogoStudioModal';

export function App() {
  const [selectedGarment, setSelectedGarment] = useState<GarmentItem | null>(null);
  const [logoModalOpen, setLogoModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Sync theme class on root <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  // Seamlessly ignite Web Audio runway soundscape on first user gesture anywhere
  useEffect(() => {
    let unlocked = false;
    const unlock = () => {
      if (unlocked) return;
      unlocked = true;
      void howlxAudio.start();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, []);

  const handleReserveFromRail = (railItem: RailGarmentItem) => {
    const match = INITIAL_GARMENTS.find((g) => g.id === railItem.id) ?? INITIAL_GARMENTS[0];
    setSelectedGarment(match);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Minimal Studio Top Strip */}
      <header className="relative z-30 flex items-center justify-between px-6 pt-5 max-w-7xl mx-auto">
        <button
          type="button"
          onClick={() => setLogoModalOpen(true)}
          className="flex items-center gap-2.5 group cursor-pointer"
          title="Open HOWLX Logo Studio"
        >
          <img
            src="/assets/howlx-logo.webp"
            alt="HOWLX"
            className="h-7 sm:h-8 w-auto object-contain transition-transform group-hover:scale-105"
          />
        </button>

        <nav className="flex items-center gap-4 sm:gap-6 text-xs font-medium text-muted-foreground">
          <a href="#archive" className="hover:text-foreground transition-colors">
            1/1 Archive
          </a>
          <a href="#studio-vault" className="hover:text-foreground transition-colors">
            Upload Vault
          </a>
          <button
            type="button"
            onClick={() => setLogoModalOpen(true)}
            className="hidden sm:inline-block hover:text-foreground transition-colors cursor-pointer"
          >
            Logo Studio
          </button>
          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
            title={darkMode ? 'Switch to Gallery Light' : 'Switch to Studio Dark'}
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </nav>
      </header>

      {/* FIRST SCREEN: Exact Interactive Clothing Rail Hero */}
      <div data-rail-demo="true" className="flex min-h-[calc(100svh-56px)] w-full items-center justify-center bg-background text-foreground">
        <ClothingRailHero
          items={RAIL_ITEMS}
          hanger="wood"
          eyebrow="HOWLX ATELIER · TEN 1/1 PIECES ON THE RAIL"
          heading="One-of-one celebrity couture, right on the rail."
          caption="Brush along the rail, slide a hanger, lift a piece to see the back."
          autoplay={true}
          onReserveItem={handleReserveFromRail}
          action={
            <a
              href="#archive"
              className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background shadow-sm outline-none transition-[transform,box-shadow] hover:-translate-y-px hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
            >
              Shop the edit
            </a>
          }
        />
      </div>

      {/* FULL 1/1 ARCHIVE CATALOG */}
      <ArchiveGrid items={INITIAL_GARMENTS} onSelect={setSelectedGarment} />

      {/* ZERO-HANG BULK PHOTO & VIDEO VAULT */}
      <StudioVault />

      {/* MINIMAL FOOTER */}
      <footer className="border-t border-border py-10 px-6 text-center">
        <div className="max-w-5xl mx-auto flex flex-col items-center gap-3">
          <img src="/assets/howlx-logo.webp" alt="HOWLX" className="h-8 w-auto opacity-85" />
          <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
            HOWLX ATELIER · CELEBRITY 1/1 COUTURE · NEVER REPRODUCED
          </p>
        </div>
      </footer>

      {/* Floating Minimal Audio Console */}
      <AudioConsole />

      {/* Modals */}
      <GarmentModal item={selectedGarment} onClose={() => setSelectedGarment(null)} />
      <LogoStudioModal open={logoModalOpen} onClose={() => setLogoModalOpen(false)} />
    </div>
  );
}

export default App;
