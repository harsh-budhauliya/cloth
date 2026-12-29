import { useCallback, useEffect, useRef, useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'SHOP', href: '#shop' },
  { label: 'NEW ARRIVALS', href: '#new-arrivals' },
  { label: 'LIMITED', href: '#limited' },
  { label: 'ABOUT', href: '#about' },
];

type PolarityMap = {
  logo: boolean;
  links: boolean[];
  search: boolean;
  bag: boolean;
  menu: boolean;
};

const DEFAULT_POLARITY: PolarityMap = {
  logo: false,
  links: [false, false, false, false],
  search: false,
  bag: false,
  menu: false,
};

function parseRgbaLuminance(cssColor: string): number | null {
  const m = cssColor.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/i);
  if (!m) return null;
  const alpha = m[4] !== undefined ? Number(m[4]) : 1;
  if (alpha < 0.15) return null;
  const r = Number(m[1]);
  const g = Number(m[2]);
  const b = Number(m[3]);
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkBehind, setDarkBehind] = useState<PolarityMap>(DEFAULT_POLARITY);

  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const searchRef = useRef<HTMLButtonElement>(null);
  const bagRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);

  const samplerRef = useRef<{
    data: Uint8ClampedArray;
    w: number;
    h: number;
    natW: number;
    natH: number;
  } | null>(null);

  const sampleElementDark = useCallback((el: HTMLElement | null): boolean => {
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return false;

    const backdrop = document.querySelector('[data-howlx-backdrop]') as HTMLElement | null;
    const bdRect = backdrop?.getBoundingClientRect() ?? null;
    const sampler = samplerRef.current;

    // 5-point sample across element box for crisp binary polarity without mid-gray noise
    const pts: [number, number][] = [
      [rect.left + rect.width * 0.2, rect.top + rect.height * 0.5],
      [rect.left + rect.width * 0.5, rect.top + rect.height * 0.5],
      [rect.left + rect.width * 0.8, rect.top + rect.height * 0.5],
      [rect.left + rect.width * 0.5, rect.top + rect.height * 0.2],
      [rect.left + rect.width * 0.5, rect.top + rect.height * 0.8],
    ];

    let totalLuma = 0;
    let count = 0;

    for (const [px, py] of pts) {
      if (
        sampler &&
        bdRect &&
        px >= bdRect.left &&
        px <= bdRect.right &&
        py >= bdRect.top &&
        py <= bdRect.bottom
      ) {
        const u = (px - bdRect.left) / Math.max(1, bdRect.width);
        const v = (py - bdRect.top) / Math.max(1, bdRect.height);
        const rAspect = bdRect.width / Math.max(1, bdRect.height);
        const iAspect = sampler.natW / Math.max(1, sampler.natH);

        let imgU = u;
        let imgV = v;
        if (rAspect > iAspect) {
          const scaleY = iAspect / rAspect;
          imgV = 1.0 - (1.0 - v) * scaleY;
        } else {
          const scaleX = rAspect / iAspect;
          imgU = (u - 0.5) * scaleX + 0.5;
        }

        const sx = Math.max(0, Math.min(sampler.w - 1, Math.round(imgU * (sampler.w - 1))));
        const sy = Math.max(0, Math.min(sampler.h - 1, Math.round(imgV * (sampler.h - 1))));
        const idx = (sy * sampler.w + sx) * 4;
        const r = sampler.data[idx];
        const g = sampler.data[idx + 1];
        const b = sampler.data[idx + 2];
        totalLuma += 0.299 * r + 0.587 * g + 0.114 * b;
        count += 1;
      } else {
        const headerEl = headerRef.current;
        const stack = document.elementsFromPoint(px, py);
        for (const node of stack) {
          if (headerEl && headerEl.contains(node)) continue;
          const bg = getComputedStyle(node).backgroundColor;
          const luma = parseRgbaLuminance(bg);
          if (luma !== null) {
            totalLuma += luma;
            count += 1;
            break;
          }
        }
      }
    }

    if (count === 0) return false;
    return totalLuma / count < 142;
  }, []);

  const recomputeContrast = useCallback(() => {
    setDarkBehind((prev) => {
      const next: PolarityMap = {
        logo: sampleElementDark(logoRef.current),
        links: NAV_LINKS.map((_, i) => sampleElementDark(linkRefs.current[i] ?? null)),
        search: sampleElementDark(searchRef.current),
        bag: sampleElementDark(bagRef.current),
        menu: sampleElementDark(menuRef.current),
      };

      if (
        prev.logo === next.logo &&
        prev.search === next.search &&
        prev.bag === next.bag &&
        prev.menu === next.menu &&
        prev.links.every((v, i) => v === next.links[i])
      ) {
        return prev;
      }
      return next;
    });
  }, [sampleElementDark]);

  useEffect(() => {
    let active = true;
    const img = new Image();
    img.src = '/assets/hero/hero-fabric-stage.webp';
    img.onload = () => {
      if (!active) return;
      const w = 320;
      const h = Math.max(1, Math.round((img.naturalHeight / Math.max(1, img.naturalWidth)) * w));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (ctx) {
        ctx.drawImage(img, 0, 0, w, h);
        samplerRef.current = {
          data: ctx.getImageData(0, 0, w, h).data,
          w,
          h,
          natW: img.naturalWidth,
          natH: img.naturalHeight,
        };
        recomputeContrast();
      }
    };

    const onUpdate = () => {
      setScrolled(window.scrollY > 40);
      recomputeContrast();
    };
    onUpdate();
    window.addEventListener('resize', onUpdate, { passive: true });
    window.addEventListener('scroll', onUpdate, { passive: true });
    const raf = requestAnimationFrame(onUpdate);

    return () => {
      active = false;
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onUpdate);
      window.removeEventListener('scroll', onUpdate);
    };
  }, [recomputeContrast]);

  const forceLightBar = menuOpen || scrolled;

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        forceLightBar
          ? 'bg-[#e9e4dc]/92 backdrop-blur-md border-b border-[#141413]/15'
          : 'bg-transparent border-b border-[#141413]/10'
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo — Kept sharp and visible over both ivory wall and dark fabric */}
          <a
            ref={logoRef}
            href="#top"
            className="flex items-center shrink-0"
            aria-label="HOWLX Home"
          >
            <img
              src="/assets/howlx-logo.webp"
              alt="HAWLX"
              className={`h-7 sm:h-8 w-auto object-contain transition-[filter] duration-300 ${
                !forceLightBar && darkBehind.logo
                  ? 'brightness-110 contrast-110 drop-shadow-[0_0_8px_rgba(244,241,234,0.85)]'
                  : 'drop-shadow-[0_1px_3px_rgba(20,20,19,0.22)]'
              }`}
            />
          </a>

          {/* Center Navigation Links — White over dark background, Black over light background */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 lg:gap-12 text-[11px] font-medium tracking-[0.22em] uppercase"
          >
            {NAV_LINKS.map((item, i) => {
              const isWhite = !forceLightBar && darkBehind.links[i];
              return (
                <a
                  key={item.label}
                  ref={(el) => {
                    linkRefs.current[i] = el;
                  }}
                  href={item.href}
                  className={`nav-link-underline transition-colors duration-300 ${
                    isWhite
                      ? 'text-[#f4f1ea] hover:text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]'
                      : 'text-[#141413]/90 hover:text-[#141413]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Utility Icons — Per-icon dark/light polarity */}
          <div className="flex items-center gap-4 sm:gap-5">
            <button
              ref={searchRef}
              type="button"
              aria-label="Search"
              className={`hover:opacity-70 transition-colors duration-300 cursor-pointer ${
                !forceLightBar && darkBehind.search
                  ? 'text-[#f4f1ea] drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]'
                  : 'text-[#141413]'
              }`}
            >
              <Search className="w-[17px] h-[17px] stroke-[1.6]" />
            </button>

            <button
              ref={bagRef}
              type="button"
              aria-label="Shopping Bag"
              className={`relative hover:opacity-70 transition-colors duration-300 cursor-pointer ${
                !forceLightBar && darkBehind.bag
                  ? 'text-[#f4f1ea] drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]'
                  : 'text-[#141413]'
              }`}
            >
              <ShoppingBag className="w-[17px] h-[17px] stroke-[1.6]" />
              <span
                className={`absolute -top-1.5 -right-2 size-4 rounded-full text-[9px] font-semibold flex items-center justify-center leading-none transition-colors duration-300 ${
                  !forceLightBar && darkBehind.bag
                    ? 'bg-[#f4f1ea] text-[#141413]'
                    : 'bg-[#141413] text-[#f4f1ea]'
                }`}
              >
                1
              </span>
            </button>

            <button
              ref={menuRef}
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              className={`hover:opacity-70 transition-colors duration-300 cursor-pointer ${
                !forceLightBar && darkBehind.menu
                  ? 'text-[#f4f1ea] drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]'
                  : 'text-[#141413]'
              }`}
            >
              {menuOpen ? (
                <X className="w-[18px] h-[18px] stroke-[1.6]" />
              ) : (
                <Menu className="w-[18px] h-[18px] stroke-[1.6]" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Clean Responsive Drawer */}
      {menuOpen && (
        <div className="bg-[#e9e4dc]/95 border-t border-[#141413]/12 px-5 sm:px-10 lg:px-14 py-5 shadow-sm">
          <nav className="mx-auto max-w-[1440px] flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 text-[11px] font-medium tracking-[0.22em] uppercase text-[#141413]">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="nav-link-underline w-fit py-1"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
