import { useEffect } from 'react';
import { howlxAudio } from './audio/howlxAudio';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';

export function App() {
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

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
      </main>
    </div>
  );
}

export default App;
