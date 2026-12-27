import { useState, useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { GarmentItem } from '../data/garments';

interface ArchiveGridProps {
  items: GarmentItem[];
  onSelect: (item: GarmentItem) => void;
}

const CATEGORIES = ['ALL', 'OUTERWEAR', 'TOPS', 'DENIM', 'KNITWEAR', 'LOOKBOOK'] as const;

export function ArchiveGrid({ items, onSelect }: ArchiveGridProps) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('ALL');
  const [visibleCount, setVisibleCount] = useState(8);

  const filtered = useMemo(() => {
    if (category === 'ALL') return items;
    return items.filter((g) => g.category === category);
  }, [items, category]);

  const shown = filtered.slice(0, visibleCount);

  return (
    <section id="archive" className="py-16 sm:py-20 px-6 max-w-7xl mx-auto border-t border-border">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground mb-2">
            COMPLETE 1/1 ARCHIVE · {items.length} SAMPLES
          </p>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight">
            The Edit — Crafted Once, Never Repeated
          </h2>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:flex-wrap sm:overflow-visible">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setVisibleCount(8);
              }}
              className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-foreground text-background'
                  : 'border border-border text-muted-foreground hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {shown.map((item) => (
          <article
            key={item.id}
            onClick={() => onSelect(item)}
            className="vault-card group rounded-2xl border border-border bg-card p-4 flex flex-col justify-between cursor-pointer hover:border-foreground/30 hover:shadow-sm transition-all"
          >
            <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground mb-2">
              <span>1/1 ONLY</span>
              <span>{item.price}</span>
            </div>

            <div className="relative h-64 flex items-center justify-center overflow-hidden my-2 rounded-xl bg-muted/40">
              <img
                src={item.thumb}
                alt={item.name}
                loading="lazy"
                decoding="async"
                className="max-h-56 w-auto object-contain group-hover:scale-105 transition-transform duration-500"
              />
            </div>

            <div className="border-t border-border pt-3 space-y-1">
              <div className="flex items-center justify-between text-[10px] font-mono tracking-wider text-muted-foreground">
                <span>{item.category}</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-sm font-medium tracking-tight truncate">{item.name}</h3>
              <p className="text-xs text-muted-foreground truncate">{item.celebrityFit}</p>
            </div>
          </article>
        ))}
      </div>

      {visibleCount < filtered.length && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + 8)}
            className="rounded-full border border-border px-6 py-2.5 text-xs font-medium tracking-wide text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            Load more ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </section>
  );
}
