import { useState } from 'react';
import { X, Download } from 'lucide-react';

interface LogoStudioModalProps {
  open: boolean;
  onClose: () => void;
}

const BACKDROPS = [
  {
    id: 'gallery',
    label: 'GALLERY WHITE',
    style: 'radial-gradient(circle at 50% 50%, #ffffff 0%, #f1f1f1 100%)',
    hintDark: true,
  },
  {
    id: 'obsidian',
    label: 'OBSIDIAN SPOTLIGHT',
    style: 'radial-gradient(circle at 50% 45%, #2b1d0b 0%, #09070c 60%, #030204 100%)',
    hintDark: false,
  },
  {
    id: 'chrome',
    label: 'LIQUID TITANIUM',
    style: 'linear-gradient(135deg, #1b1e26 0%, #373c47 45%, #12141a 100%)',
    hintDark: false,
  },
  {
    id: 'velvet',
    label: 'OXBLOOD VELVET',
    style: 'radial-gradient(circle at 50% 50%, #4b1221 0%, #17060b 65%, #070305 100%)',
    hintDark: false,
  },
];

export function LogoStudioModal({ open, onClose }: LogoStudioModalProps) {
  const [selectedBg, setSelectedBg] = useState(BACKDROPS[1]);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        className="rounded-3xl border border-border bg-card max-w-4xl w-full p-6 sm:p-8 space-y-6 relative shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="font-mono text-[10px] tracking-[0.24em] text-muted-foreground uppercase mb-1">
              BRAND IDENTITY · TRANSPARENT EMBLEM
            </p>
            <h2 className="text-2xl font-medium tracking-tight">HOWLX Chrome-Leopard Logo Studio</h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full border border-border hover:bg-muted flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div
          className="relative rounded-2xl border border-border overflow-hidden h-72 sm:h-96 flex items-center justify-center transition-all duration-500"
          style={{ background: selectedBg.style, perspective: '1000px' }}
          onMouseMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const nx = (e.clientX - rect.left) / rect.width - 0.5;
            const ny = (e.clientY - rect.top) / rect.height - 0.5;
            setTilt({ rx: -ny * 18, ry: nx * 24 });
          }}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        >
          <img
            src="/assets/howlx-logo.png"
            alt="HOWLX Clean Transparent Logo"
            className="w-[82%] max-w-[580px] h-auto select-none transition-transform duration-150 ease-out drop-shadow-[0_24px_40px_rgba(0,0,0,0.45)]"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.03)`,
            }}
          />
          <span
            className={`absolute bottom-3 right-4 font-mono text-[10px] tracking-[0.2em] uppercase ${
              selectedBg.hintDark ? 'text-black/45' : 'text-white/55'
            }`}
          >
            MOVE CURSOR FOR 3D TILT
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {BACKDROPS.map((bg) => (
              <button
                key={bg.id}
                type="button"
                onClick={() => setSelectedBg(bg)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] tracking-wider transition-colors cursor-pointer ${
                  selectedBg.id === bg.id
                    ? 'bg-foreground text-background font-medium'
                    : 'border border-border text-muted-foreground hover:text-foreground'
                }`}
              >
                {bg.label}
              </button>
            ))}
          </div>

          <a
            href="/assets/howlx-logo.png"
            download="HOWLX-Transparent-Logo.png"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-foreground text-background font-medium text-xs tracking-wide hover:opacity-90 transition-opacity"
          >
            <Download className="w-4 h-4" />
            <span>Download Transparent PNG</span>
          </a>
        </div>
      </div>
    </div>
  );
}
