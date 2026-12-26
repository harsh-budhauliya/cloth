import { useState } from 'react';
import { X, ShieldCheck, CheckCircle2 } from 'lucide-react';
import type { GarmentItem } from '../data/garments';

interface GarmentModalProps {
  item: GarmentItem | null;
  onClose: () => void;
}

export function GarmentModal({ item, onClose }: GarmentModalProps) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [requested, setRequested] = useState(false);
  const [clientName, setClientName] = useState('');
  const [stylistContact, setStylistContact] = useState('');

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-xl overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="rounded-3xl border border-border bg-card max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 overflow-hidden relative my-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full border border-border bg-background/80 hover:bg-muted flex items-center justify-center text-foreground cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div
          className="relative min-h-[340px] sm:min-h-[460px] flex items-center justify-center p-8 bg-muted/40"
          style={{ perspective: '1000px' }}
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            setTilt({ rx: -y * 16, ry: x * 22 });
          }}
          onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
        >
          <img
            src={item.full}
            alt={item.name}
            className="max-h-[400px] w-auto object-contain transition-transform duration-150 ease-out select-none"
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(1.03)`,
            }}
          />
          <span className="absolute bottom-4 left-5 font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
            SERIAL #{item.id.toUpperCase()} · 1/1 EDITION
          </span>
        </div>

        <div className="p-6 sm:p-9 flex flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-border">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.18em]">
              <span className="px-2.5 py-1 rounded-full border border-border text-foreground">
                {item.edition}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-muted text-muted-foreground">
                {item.category}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight leading-tight">
              {item.name}
            </h2>

            <div className="flex items-baseline justify-between border-y border-border py-3">
              <span className="text-xs uppercase tracking-[0.16em] text-muted-foreground">Private Reserve</span>
              <span className="text-xl font-medium">{item.price}</span>
            </div>

            <div className="space-y-2 text-sm text-muted-foreground leading-relaxed">
              <p>{item.material}</p>
              <div className="flex items-center gap-2 text-xs font-mono text-foreground pt-1">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Includes 1/1 Ownership Certificate · {item.celebrityFit}</span>
              </div>
            </div>
          </div>

          {requested ? (
            <div className="rounded-2xl border border-border bg-muted/50 p-5 space-y-2 text-center">
              <CheckCircle2 className="w-7 h-7 text-foreground mx-auto" />
              <div className="text-base font-medium">Atelier Dossier Locked</div>
              <p className="text-xs text-muted-foreground">
                Reserved <span className="text-foreground font-medium">{item.name}</span> for private styling review.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setRequested(true);
              }}
              className="space-y-3"
            >
              <div className="font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                RESERVE THIS 1/1 PIECE (STYLING / CELEBRITY PULL)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  type="text"
                  required
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Celebrity / Stylist Name"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <input
                  type="text"
                  required
                  value={stylistContact}
                  onChange={(e) => setStylistContact(e.target.value)}
                  placeholder="Instagram / WhatsApp / Agency"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-background border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-full bg-foreground text-background font-medium text-xs tracking-[0.16em] uppercase hover:opacity-90 transition-opacity cursor-pointer"
              >
                Request 1/1 Acquisition
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
