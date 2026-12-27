import { useEffect, useState } from 'react';
import { Menu, Moon, Search, ShoppingBag, Sun, X } from 'lucide-react';
import { INITIAL_GARMENTS, RAIL_ITEMS, type GarmentItem } from './data/garments';
import { howlxAudio } from './audio/howlxAudio';
import { EditorialHero } from './components/EditorialHero';
import { ClothingRailHero, type RailGarmentItem } from './components/ClothingRailHero';
import { JaguarBackdrop } from './components/JaguarBackdrop';
import { AudioConsole } from './components/AudioConsole';
import { ArchiveGrid } from './components/ArchiveGrid';
import { StudioVault } from './components/StudioVault';
import { GarmentModal } from './components/GarmentModal';
import { LogoStudioModal } from './components/LogoStudioModal';

const CHARCOAL_SECTION_VARS = {
  '--background': '#211e1b',
  '--color-background': '#211e1b',
  '--foreground': '#f4f0e8',
  '--color-foreground': '#f4f0e8',
  '--card': '#2b2723',
  '--color-card': '#2b2723',
  '--card-foreground': '#f4f0e8',
  '--color-card-foreground': '#f4f0e8',
  '--muted': '#332e29',
  '--color-muted': '#332e29',
  '--muted-foreground': '#b8afa2',
  '--color-muted-foreground': '#b8afa2',
  '--border': 'rgba(201, 150, 76, 0.2)',
  '--color-border': 'rgba(201, 150, 76, 0.2)',
  '--ring': 'rgba(201, 150, 76, 0.4)',
  '--color-ring': 'rgba(201, 150, 76, 0.4)',
} as React.CSSProperties;

export function App() {
  const [selectedGarment, setSelectedGarment] = useState<GarmentItem | null>(null);
  const [logoModalOpen, setLogoModalOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync theme class on root <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Ignite Web Audio runway soundscape on first user gesture anywhere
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

  const handleInspectLook01 = () => {
    const look01 = INITIAL_GARMENTS.find((g) => g.id === 'hx-01') ?? INITIAL_GARMENTS[0];
    setSelectedGarment(look01);
  };

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Static Consistent Top Navigation (Same Color & Surface Always) */}
      <header className="fixed top-0 inset-x-0 z-40 bg-background border-b border-border">
        <div className="flex items-center justify-between px-6 sm:px-10 lg:px-14 h-16 max-w-[1440px] mx-auto">
          <button
            id="howlx-header-logo"
            type="button"
            onClick={() => setLogoModalOpen(true)}
            className="flex items-center gap-2 hover:opacity-85 transition-opacity cursor-pointer"
            title="Open HOWLX Logo Studio"
          >
            <img
              src="/assets/howlx-logo.webp"
              alt="HOWLX"
              className="h-7 sm:h-9 w-auto object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.18)]"
            />
          </button>

          {/* Center Editorial Nav Links */}
          <nav
            id="howlx-header-nav"
            className="hidden md:flex items-center gap-8 lg:gap-11 text-[11px] font-medium tracking-[0.22em] uppercase text-foreground/85"
          >
            <a
              href="#clothing-rail"
              className="nav-link-underline hover:text-foreground transition-colors"
            >
              SHOP
            </a>
            <a
              href="#archive"
              className="nav-link-underline hover:text-foreground transition-colors"
            >
              NEW ARRIVALS
            </a>
            <a
              href="#clothing-rail"
              className="nav-link-underline hover:text-foreground transition-colors"
            >
              LIMITED
            </a>
            <a
              href="#studio-vault"
              className="nav-link-underline hover:text-foreground transition-colors"
            >
              ABOUT
            </a>
          </nav>

          {/* Right Minimal Icon Controls */}
          <div className="flex items-center gap-4 sm:gap-5 text-foreground/85">
            <button
              type="button"
              onClick={() => scrollToSection('archive')}
              aria-label="Browse 1/1 Archive"
              title="Browse 1/1 Archive"
              className="hover:text-foreground transition-colors cursor-pointer"
            >
              <Search className="w-[17px] h-[17px] stroke-[1.5]" />
            </button>

            <button
              type="button"
              onClick={handleInspectLook01}
              aria-label="Inspect reserved 1/1 piece"
              title="Inspect Look 01 · 1/1"
              className="relative hover:text-foreground transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[17px] h-[17px] stroke-[1.5]" />
              <span className="absolute -top-1.5 -right-2 size-4 rounded-full bg-[#b88238] text-[#f4f0e8] text-[9px] font-semibold flex items-center justify-center leading-none">
                1
              </span>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="hidden sm:flex items-center justify-center hover:text-foreground transition-colors cursor-pointer"
              title={darkMode ? 'Switch to Ivory Studio' : 'Switch to Charcoal Studio'}
              aria-label="Toggle theme"
            >
              {darkMode ? (
                <Sun className="w-[16px] h-[16px] stroke-[1.5]" />
              ) : (
                <Moon className="w-[16px] h-[16px] stroke-[1.5]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="flex items-center justify-center hover:text-foreground transition-colors cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-[18px] h-[18px] stroke-[1.5]" />
              ) : (
                <Menu className="w-[18px] h-[18px] stroke-[1.5]" />
              )}
            </button>
          </div>
        </div>

        {/* Clean Minimal Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-border bg-background/95 backdrop-blur-xl px-6 sm:px-10 lg:px-16 py-5">
            <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-3 text-[11px] font-medium tracking-[0.2em] uppercase">
              <button
                type="button"
                onClick={() => scrollToSection('clothing-rail')}
                className="text-left py-2 border-b border-border/60 md:border-b-0 hover:opacity-70 cursor-pointer"
              >
                01 · The Rail (10 Pieces)
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('archive')}
                className="text-left py-2 border-b border-border/60 md:border-b-0 hover:opacity-70 cursor-pointer"
              >
                02 · 1/1 Archive
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('studio-vault')}
                className="text-left py-2 border-b border-border/60 md:border-b-0 hover:opacity-70 cursor-pointer"
              >
                03 · Atelier Vault
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setLogoModalOpen(true);
                }}
                className="text-left py-2 border-b border-border/60 md:border-b-0 hover:opacity-70 cursor-pointer"
              >
                04 · Logo Studio
              </button>
              <button
                type="button"
                onClick={() => setDarkMode((d) => !d)}
                className="text-left py-2 hover:opacity-70 cursor-pointer"
              >
                Theme: {darkMode ? 'Charcoal' : 'Warm Ivory'}
              </button>
            </div>
          </div>
        )}
      </header>

      {/* SECTION 1: Pure Centered Model Hero with Behind-Model Poster Lettering */}
      <EditorialHero />

      {/* SECTION 2: Muted Charcoal Editorial Reveal with Subtle Jaguar Jacquard Backdrop */}
      <div
        id="clothing-rail"
        data-rail-demo="true"
        style={CHARCOAL_SECTION_VARS}
        className="dark relative overflow-hidden w-full bg-[#211e1b] text-[#f4f0e8]"
      >
        <JaguarBackdrop variant="charcoal" className="opacity-[0.075]" />
        <ClothingRailHero
          items={RAIL_ITEMS}
          hanger="wood"
          eyebrow="COLLECTION 01 · TEN 1/1 PIECES ON THE RAIL"
          heading="One-of-one celebrity couture, right on the rail."
          caption="Brush along the rail, slide a hanger, lift a piece to see the back."
          autoplay={true}
          onReserveItem={handleReserveFromRail}
          className="!bg-transparent !text-[#f4f0e8] py-4 sm:py-6"
          action={
            <a
              href="#archive"
              className="rounded-none border border-[#c9964c]/70 bg-[#f4f0e8] px-6 py-3 text-[11px] font-medium tracking-[0.22em] uppercase text-[#141413] transition-colors hover:bg-transparent hover:text-[#f4f0e8]"
            >
              View Full Archive
            </a>
          }
        />
      </div>

      {/* SECTION 3: Complete 1/1 Archive Catalog with Subtle Jaguar Texture */}
      <div className="relative overflow-hidden">
        <JaguarBackdrop variant="ivory" className="opacity-[0.04] dark:hidden" />
        <JaguarBackdrop variant="charcoal" className="hidden dark:block opacity-[0.04]" />
        <ArchiveGrid items={INITIAL_GARMENTS} onSelect={setSelectedGarment} />
      </div>

      {/* SECTION 4: Atelier Upload Vault */}
      <StudioVault />

      {/* LUXURY EDITORIAL FOOTER MATCHING HOWLX LOGO */}
      <footer className="relative overflow-hidden border-t border-border bg-card/60 pt-14 pb-20 px-6 sm:px-10 lg:px-16">
        <JaguarBackdrop variant="ivory" className="opacity-[0.05] dark:hidden" />
        <JaguarBackdrop variant="charcoal" className="hidden dark:block opacity-[0.06]" />
        <div className="relative z-10 max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          <div className="space-y-3">
            <img
              src="/assets/howlx-logo.webp"
              alt="HOWLX"
              className="h-10 w-auto object-contain drop-shadow-[0_4px_12px_rgba(0,0,0,0.16)]"
            />
            <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">
              One-of-one luxury streetwear and celebrity outerwear. Crafted once in studio and never reproduced.
            </p>
          </div>

          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-[10px] font-medium tracking-[0.24em] uppercase text-muted-foreground">
              <span className="size-1.5 rounded-full bg-[#b88238]" />
              <span>ATELIER DIRECTORY</span>
            </div>
            <div className="flex flex-wrap md:flex-col gap-x-6 gap-y-2 text-[11px] tracking-[0.16em] uppercase">
              <a href="#clothing-rail" className="nav-link-underline w-fit hover:opacity-70">
                Shop Collection
              </a>
              <a href="#archive" className="nav-link-underline w-fit hover:opacity-70">
                1/1 Archive
              </a>
              <a href="#studio-vault" className="nav-link-underline w-fit hover:opacity-70">
                Atelier Vault
              </a>
              <button
                type="button"
                onClick={() => setLogoModalOpen(true)}
                className="nav-link-underline w-fit text-left uppercase hover:opacity-70 cursor-pointer"
              >
                Logo Studio
              </button>
            </div>
          </div>

          <div className="space-y-2 md:text-right">
            <div className="text-[10px] font-medium tracking-[0.24em] uppercase text-muted-foreground">
              PROVENANCE &amp; PULLS
            </div>
            <p className="text-xs text-muted-foreground">
              Every piece ships with a signed 1/1 ownership dossier and studio provenance seal.
            </p>
            <p className="text-[10px] tracking-[0.22em] text-[#b88238] font-medium uppercase pt-2">
              HOWLX ATELIER · COLLECTION 01 · 1/1
            </p>
          </div>
        </div>
      </footer>

      {/* Minimal Audio Console (appears softly after scrolling past the hero) */}
      <div
        className={`transition-opacity duration-500 ${
          scrollY > 140 ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <AudioConsole />
      </div>

      {/* Modals */}
      <GarmentModal item={selectedGarment} onClose={() => setSelectedGarment(null)} />
      <LogoStudioModal open={logoModalOpen} onClose={() => setLogoModalOpen(false)} />
    </div>
  );
}

export default App;
