import { useEffect, useState } from 'react';
import { Volume2, VolumeX, SlidersHorizontal } from 'lucide-react';
import { howlxAudio, type AudioMood } from '../audio/howlxAudio';

const MOODS: AudioMood[] = ['RUNWAY NOIR', 'VELVET BASS', 'CHROME AMBIENT'];

export function AudioConsole() {
  const [playing, setPlaying] = useState(howlxAudio.isPlaying);
  const [volume, setVolume] = useState(howlxAudio.currentVolume);
  const [mood, setMood] = useState<AudioMood>(howlxAudio.currentMood);
  const [bars, setBars] = useState<number[]>([0.2, 0.4, 0.3, 0.5, 0.35, 0.25, 0.45, 0.3]);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const unsub = howlxAudio.subscribe(() => {
      setPlaying(howlxAudio.isPlaying);
      setVolume(howlxAudio.currentVolume);
      setMood(howlxAudio.currentMood);
    });

    let raf = 0;
    const updateBars = () => {
      if (!document.hidden && howlxAudio.isPlaying) {
        setBars(howlxAudio.getTelemetry().bars);
      }
      raf = requestAnimationFrame(updateBars);
    };
    raf = requestAnimationFrame(updateBars);

    return () => {
      unsub();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
      {expanded && (
        <div className="rounded-2xl border border-border bg-card/95 backdrop-blur-xl p-4 w-64 space-y-3 text-xs shadow-lg">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <span className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
              ATELIER AUDIO
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">108.7 BPM</span>
          </div>

          <div className="space-y-1.5">
            {MOODS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => howlxAudio.setMood(m)}
                className={`w-full px-3 py-1.5 rounded-lg text-left font-mono text-[11px] tracking-wider transition-colors cursor-pointer ${
                  mood === m
                    ? 'bg-foreground text-background font-medium'
                    : 'bg-muted/60 text-foreground/80 hover:bg-muted'
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <div className="space-y-1 pt-1">
            <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
              <span>VOLUME</span>
              <span>{Math.round(volume * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={volume}
              onChange={(e) => howlxAudio.setVolume(parseFloat(e.target.value))}
              className="w-full accent-foreground cursor-pointer"
            />
          </div>
        </div>
      )}

      <div className="rounded-full border border-border bg-card/90 backdrop-blur-md px-3 py-1.5 flex items-center gap-2.5 shadow-sm">
        <button
          type="button"
          onClick={() => howlxAudio.toggle()}
          className="flex items-center gap-2 text-xs font-medium cursor-pointer"
          title={playing ? 'Mute soundscape' : 'Play soundscape'}
        >
          <span
            className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
              playing ? 'bg-foreground text-background' : 'bg-muted text-foreground'
            }`}
          >
            {playing ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </span>
          <span className="hidden sm:inline font-mono text-[10px] tracking-[0.16em] uppercase text-muted-foreground">
            {playing ? 'Sound On' : 'Sound'}
          </span>
        </button>

        <div className="flex items-end gap-[2px] h-4 px-0.5" aria-hidden="true">
          {bars.slice(0, 5).map((v, idx) => (
            <span
              key={idx}
              className="w-[2px] rounded-full bg-foreground transition-[height] duration-75"
              style={{
                height: `${Math.max(20, Math.min(100, Math.round((playing ? v : 0.16) * 100)))}%`,
                opacity: playing ? 0.85 : 0.25,
              }}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="w-6 h-6 rounded-full hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          title="Audio settings"
        >
          <SlidersHorizontal className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
