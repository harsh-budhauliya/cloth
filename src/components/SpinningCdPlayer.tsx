import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { howlxAudio } from '../audio/howlxAudio';

// Seamless vector leopard/cheetah rosette pattern matching the HOWLX emblem palette
const CHEETAH_PATTERN_URI = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='36' height='36' viewBox='0 0 36 36'>
    <rect width='36' height='36' fill='#c68947'/>
    <ellipse cx='9' cy='8' rx='4.4' ry='3.6' fill='#8e5222' opacity='0.55'/>
    <path d='M5.5 6.2c1.2-1.8 4.4-1.9 6.2-.5M12.3 9.4c-.7 1.9-3.1 2.7-5.1 1.9M4.9 9.5c-.4-1.1-.1-2.1.4-2.8' stroke='#16100a' stroke-width='1.55' stroke-linecap='round' fill='none'/>
    <ellipse cx='27' cy='10' rx='4.2' ry='3.4' fill='#8e5222' opacity='0.55'/>
    <path d='M23.8 8.3c1.6-1.5 4.5-1.3 5.9.3M30 11.4c-.8 1.6-2.9 2.3-4.8 1.6M23.2 11.1c-.3-.9 0-1.9.5-2.5' stroke='#16100a' stroke-width='1.5' stroke-linecap='round' fill='none'/>
    <ellipse cx='18' cy='21' rx='4.6' ry='3.7' fill='#8e5222' opacity='0.55'/>
    <path d='M14.4 19c1.5-1.6 4.7-1.6 6.2-.2M21.4 22.1c-.7 1.9-3.1 2.6-5 1.8M13.8 21.8c-.4-1 .1-2 .6-2.6' stroke='#16100a' stroke-width='1.6' stroke-linecap='round' fill='none'/>
    <ellipse cx='7' cy='29' rx='3.8' ry='3.1' fill='#8e5222' opacity='0.55'/>
    <path d='M4.1 27.5c1.3-1.3 3.9-1.2 5 .3M9.5 30.2c-.6 1.4-2.6 2-4.2 1.4' stroke='#16100a' stroke-width='1.45' stroke-linecap='round' fill='none'/>
    <ellipse cx='29' cy='28' rx='4' ry='3.2' fill='#8e5222' opacity='0.55'/>
    <path d='M25.8 26.4c1.4-1.4 4.1-1.3 5.3.2M31.6 29.2c-.7 1.6-2.8 2.1-4.5 1.4' stroke='#16100a' stroke-width='1.45' stroke-linecap='round' fill='none'/>
    <circle cx='18' cy='6' r='1.3' fill='#16100a'/>
    <circle cx='4' cy='18' r='1.4' fill='#16100a'/>
    <circle cx='33' cy='19' r='1.2' fill='#16100a'/>
    <circle cx='18' cy='32' r='1.3' fill='#16100a'/>
  </svg>`
)}")`;

export function SpinningCdPlayer() {
  const [playing, setPlaying] = useState(howlxAudio.isPlaying);
  const [bars, setBars] = useState<number[]>([0.24, 0.42, 0.34, 0.56, 0.32]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const suppressHoverRef = useRef(false);

  useEffect(() => {
    const unsub = howlxAudio.subscribe(() => {
      setPlaying(howlxAudio.isPlaying);
    });

    let raf = 0;
    const tickBars = () => {
      if (!document.hidden && howlxAudio.isPlaying) {
        setBars(howlxAudio.getTelemetry().bars);
      }
      raf = requestAnimationFrame(tickBars);
    };
    raf = requestAnimationFrame(tickBars);

    return () => {
      unsub();
      cancelAnimationFrame(raf);
    };
  }, []);

  const handleMouseEnter = () => {
    if (!suppressHoverRef.current) {
      setDrawerOpen(true);
    }
  };

  const handleMouseLeave = () => {
    suppressHoverRef.current = false;
    setDrawerOpen(false);
  };

  const handleToggleAndRetract = (btn?: HTMLButtonElement | null) => {
    howlxAudio.toggle();
    suppressHoverRef.current = true;
    setDrawerOpen(false);
    btn?.blur();
  };

  return (
    <div
      data-howlx-player="true"
      onMouseLeave={handleMouseLeave}
      className="relative size-14 sm:size-[62px] select-none"
    >
      {/* HOVER-REVEAL TRANSPARENT EDITORIAL BOX (Matches original HOWLX glass pill aesthetic) */}
      <div
        aria-hidden={!drawerOpen}
        className={`hidden sm:flex items-center absolute right-full top-1/2 -translate-y-1/2 pr-2.5 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          drawerOpen
            ? 'opacity-100 translate-x-0 pointer-events-auto'
            : 'opacity-0 translate-x-3 pointer-events-none'
        }`}
      >
        <div className="flex items-stretch bg-transparent backdrop-blur-md border border-[#141413]/25 text-[#141413] shadow-[0_12px_32px_rgba(20,20,19,0.08)]">
          {/* Editorial Track Metadata */}
          <div className="flex flex-col justify-center w-[178px] px-3.5 py-2">
            <div className="flex items-center justify-between gap-2 text-[8px] tracking-[0.22em] uppercase text-[#5f5951]">
              <span className="flex items-center gap-1.5">
                <svg
                  viewBox="0 0 24 24"
                  className={`w-2 h-2 fill-[#141413] ${playing ? 'animate-pulse' : 'opacity-45'}`}
                  aria-hidden="true"
                >
                  <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
                </svg>
                <span className="text-[#141413] font-medium whitespace-nowrap">
                  {playing ? 'ON DECK' : 'STANDBY'}
                </span>
              </span>
              <span className="text-[#141413]/70 whitespace-nowrap truncate">NINE VICIOUS</span>
            </div>

            <div className="mt-1 pt-1 border-t border-[#141413]/15 flex items-center justify-between gap-3">
              <span className="font-editorial italic text-[17px] leading-none font-medium text-[#141413] tracking-[0.01em] whitespace-nowrap">
                Casino
              </span>

              <span className="flex items-end gap-[2px] h-3 shrink-0" aria-hidden="true">
                {bars.map((v, i) => (
                  <span
                    key={i}
                    className="w-[1.5px] bg-[#141413] transition-[height] duration-75"
                    style={{
                      height: `${Math.max(22, Math.min(100, Math.round((playing ? v : 0.2) * 100)))}%`,
                      opacity: playing ? 0.9 : 0.25,
                    }}
                  />
                ))}
              </span>
            </div>
          </div>

          {/* Minimalist Play/Pause & Apple Music Track Link Rail */}
          <div className="flex items-center gap-1.5 border-l border-[#141413]/18 px-3">
            <button
              type="button"
              tabIndex={drawerOpen ? 0 : -1}
              onClick={(e) => handleToggleAndRetract(e.currentTarget)}
              aria-label={playing ? 'Pause soundtrack' : 'Play soundtrack'}
              className="size-7 border border-[#141413]/25 bg-transparent text-[#141413] hover:bg-[#141413] hover:text-[#f4f1ea] hover:border-[#141413] transition-colors flex items-center justify-center cursor-pointer"
            >
              {playing ? (
                <Pause className="w-3 h-3 fill-current" />
              ) : (
                <Play className="w-3 h-3 fill-current ml-0.5" />
              )}
            </button>

            <button
              type="button"
              tabIndex={drawerOpen ? 0 : -1}
              aria-label="Casino track badge"
              className="size-7 border border-[#141413]/25 bg-transparent text-[#141413]/75 flex items-center justify-center cursor-default"
            >
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* PURE SPINNING BLACK CD WITH CHEETAH PRINT CENTER CIRCLE */}
      <button
        type="button"
        onMouseEnter={handleMouseEnter}
        onClick={(e) => handleToggleAndRetract(e.currentTarget)}
        aria-label={playing ? 'Pause HOWLX track' : 'Play HOWLX track'}
        title={playing ? 'Pause Casino' : 'Play Casino'}
        className="relative z-10 block size-full rounded-full cursor-pointer shadow-[0_14px_30px_rgba(12,11,10,0.42)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
      >
        <span
          className="relative flex size-full items-center justify-center rounded-full border border-white/10 cd-spin shadow-[inset_0_0_12px_rgba(255,255,255,0.08)]"
          style={{
            animationDuration: playing ? '3.8s' : '12s',
            background:
              'conic-gradient(from 25deg, #090909 0deg, #242322 44deg, #0c0c0b 92deg, #343230 144deg, #0a0a09 200deg, #21201f 266deg, #0d0d0c 320deg, #090909 360deg)',
          }}
        >
          <span
            aria-hidden="true"
            className="absolute inset-[3px] rounded-full opacity-55"
            style={{
              background:
                'repeating-radial-gradient(circle, transparent 0 2px, rgba(255,255,255,0.09) 2px 3px)',
            }}
          />

          {/* Cheetah / Leopard Print Center Circle */}
          <span
            className="relative size-[24px] sm:size-[26px] rounded-full border border-[#b98a4a]/70 flex items-center justify-center shadow-[inset_0_0_6px_rgba(0,0,0,0.45)]"
            style={{
              backgroundImage: CHEETAH_PATTERN_URI,
              backgroundSize: '26px 26px',
              backgroundPosition: 'center',
            }}
          >
            <span className="size-[6px] rounded-full bg-[#0b0b0a] ring-1 ring-[#e9e4dc]/75" />
          </span>
        </span>
      </button>
    </div>
  );
}
