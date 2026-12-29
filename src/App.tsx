import { useEffect, useState } from 'react';
import { howlxAudio } from './audio/howlxAudio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { WildWithinSection } from './components/WildWithinSection';

export function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  // Start Casino soundtrack on first gesture anywhere outside the CD player itself
  useEffect(() => {
    let unlocked = false;
    const unlock = (e: Event) => {
      if (e.target instanceof Element && e.target.closest('[data-howlx-player]')) {
        return;
      }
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

  useEffect(() => {
    const updateProgress = () => {
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / max)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#e9e4dc] text-[#141413]">
      {/* Precision Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] z-50 origin-left bg-gradient-to-r from-[#141413] via-[#b88946] to-[#141413]"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />
      <Navbar />
      <main className="relative">
        {/* Continuous ambient studio plaster daylight wash spanning the entire page top-to-bottom */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 opacity-65"
          style={{
            background:
              'radial-gradient(circle at 78% 16%, rgba(255,252,246,0.52) 0%, transparent 52%), radial-gradient(circle at 18% 62%, rgba(255,251,244,0.36) 0%, transparent 48%), linear-gradient(128deg, rgba(20,20,19,0.025) 0%, transparent 45%, rgba(20,20,19,0.035) 100%)',
          }}
        />
        <HeroSection />
        <WildWithinSection />
      </main>
    </div>
  );
}

export default App;
