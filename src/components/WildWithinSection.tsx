import { useState } from 'react';
import { ArrowRight, Crown, Gem, Globe, X, Zap } from 'lucide-react';

const PILLARS = [
  {
    icon: Crown,
    title: 'LIMITED DROPS',
    subtitle: "Once It's Gone, It's Gone",
  },
  {
    icon: Gem,
    title: 'PREMIUM QUALITY',
    subtitle: 'Built to Last',
  },
  {
    icon: Zap,
    title: 'BOLD DESIGNS',
    subtitle: 'Stand Apart',
  },
  {
    icon: Globe,
    title: 'INDIAN STREETS',
    subtitle: 'High Fashion, Local Price',
  },
] as const;

const COLLECTION_PIECES = [
  {
    id: 'hx-01',
    name: 'Nocturne Leopard Selvedge',
    edition: '01/01 — BESPOKE',
    price: '$4,200',
    image: '/assets/garments/hx-01-full.webp',
  },
  {
    id: 'hx-02',
    name: 'Solaris Predator Puffer',
    edition: '01/01 — ONE OF ONE',
    price: '$3,850',
    image: '/assets/garments/hx-02-full.webp',
  },
  {
    id: 'hx-03',
    name: 'Cobalt Fang Shearling',
    edition: '01/01 — RUNWAY',
    price: '$4,600',
    image: '/assets/garments/hx-03-full.webp',
  },
  {
    id: 'hx-11',
    name: 'Savanna Bleached Denim',
    edition: '01/01 — ARCHIVE',
    price: '$3,100',
    image: '/assets/garments/hx-11-full.webp',
  },
] as const;

export function WildWithinSection() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [reservedIds, setReservedIds] = useState<Record<string, boolean>>({});

  return (
    <>
      <section
        id="about"
        aria-label="HAWLX — The Wild Within"
        className="relative w-full min-h-[100svh] h-[100svh] min-h-[680px] overflow-hidden isolate bg-[#e9e4dc] text-[#141413] flex flex-col justify-between"
      >
        <span id="shop" className="sr-only" />
        <span id="new-arrivals" className="sr-only" />
        <span id="limited" className="sr-only" />

        {/* LAYER 0: Pure Responsive Studio Plaster Canvas (Top matches Hero bottom #d3ccc1) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'linear-gradient(180deg, #d3ccc1 0%, #e1dbd0 16%, #e9e4dc 42%, #e9e4dc 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              'radial-gradient(circle at 24% 44%, rgba(255,252,246,0.5) 0%, transparent 55%)',
          }}
        />

        {/* LAYER 1: Exact Upside-Down Replica of Hero's Basalt Stone */}
        <img
          src="/assets/wild/hero-stone-mirror.webp"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute inset-0 size-full object-cover object-top z-[6] drop-shadow-[0_14px_20px_rgba(0,0,0,0.28)] select-none"
        />

        {/* LAYER 2A (Desktop >= 768px): Real Woven Black Linen Curtains sweeping from top-right to bottom-left */}
        <img
          src="/assets/wild/cloth-curtain-back.webp"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none hidden md:block absolute inset-0 size-full object-cover object-right-bottom z-[2] select-none"
        />
        <img
          src="/assets/wild/cloth-drape-diag.webp"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none hidden md:block absolute inset-0 size-full object-cover object-right-bottom z-[3] select-none"
        />

        {/* LAYER 2B (Mobile < 768px): Clean right-and-bottom draped black cloth keeping left text plaster 100% readable */}
        <img
          src="/assets/wild/cloth-curtain-back.webp"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none md:hidden absolute top-[4%] -right-[14%] w-[92vw] max-w-[440px] h-[54vh] object-cover object-left-top z-[2] select-none"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none md:hidden absolute bottom-[62px] inset-x-0 w-full h-[38vh] z-[3]"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 34%, rgba(0,0,0,1) 100%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 34%, rgba(0,0,0,1) 100%)',
          }}
        >
          <img
            src="/assets/wild/cloth-drape-diag.webp"
            alt=""
            draggable={false}
            className="size-full object-cover object-bottom select-none"
          />
        </div>

        {/* Bottom dark draped floor scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-32 sm:h-44 md:h-52 z-[4] bg-gradient-to-t from-[#0b0a09] via-[#100f0e]/85 to-transparent"
        />

        {/* Subtle Bottom-Left Leopard Fur Corner Accent */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute bottom-12 left-0 w-44 lg:w-60 h-28 z-[15] overflow-hidden opacity-90"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse at bottom left, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 74%)',
            maskImage:
              'radial-gradient(ellipse at bottom left, rgba(0,0,0,1) 20%, rgba(0,0,0,0) 74%)',
          }}
        >
          <img
            src="/assets/wild/leopard-pelt.webp"
            alt=""
            className="size-full object-cover rotate-12 scale-115"
          />
        </div>

        {/* LAYER 3: Monochrome Leopard Eye — Responsive on BOTH Mobile & Desktop right behind/beside Boy */}
        <img
          src="/assets/wild/leopard-eye.webp"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute top-[14%] -right-[8%] sm:-right-[4%] md:top-[12%] md:-right-[3%] lg:right-[0%] w-[56vw] max-w-[270px] sm:max-w-[320px] md:max-w-[460px] md:w-[31vw] lg:w-[27vw] h-auto z-[5] opacity-92 brightness-110 contrast-125 drop-shadow-[0_14px_30px_rgba(0,0,0,0.45)] select-none"
        />

        {/* LAYER 4: Sitting Boy Cutout — Anchored cleanly bottom-right on BOTH Mobile & Desktop */}
        <div className="pointer-events-none absolute -right-[6%] sm:right-0 bottom-[74px] sm:bottom-[82px] md:bottom-[34px] md:right-[13%] lg:right-[15%] xl:right-[17%] z-[12] w-[78vw] max-w-[350px] sm:max-w-[400px] md:max-w-[610px] md:w-[44%] lg:w-[40%] flex justify-end">
          <img
            src="/assets/wild/boy-cutout.webp"
            alt="HAWLX model in leopard-collar distressed black denim jacket"
            draggable={false}
            loading="eager"
            decoding="async"
            className="w-full h-auto max-h-[60vh] md:max-h-[75vh] lg:max-h-[80vh] object-contain object-bottom drop-shadow-[0_26px_44px_rgba(0,0,0,0.62)] select-none"
          />
        </div>

        {/* Left Margin Vertical 4-Point Star & Hairline */}
        <div
          aria-hidden="true"
          className="hidden xl:flex flex-col items-center absolute left-6 bottom-32 z-20 pointer-events-none"
        >
          <svg viewBox="0 0 24 24" className="w-3 h-3 fill-[#141413]" aria-hidden="true">
            <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
          </svg>
          <span className="w-px h-20 bg-[#141413]/45 mt-1.5" />
        </div>

        {/* LAYER 5: Responsive Left Editorial Copy & Stacked/Wide THE WILD WITHIN Title */}
        <div className="relative z-20 mx-auto max-w-[1440px] w-full flex-1 px-5 sm:px-10 lg:px-14 pt-14 sm:pt-16 pb-20 md:pb-16 flex items-start md:items-center">
          <div className="w-[68%] sm:w-[60%] md:w-[48%] lg:w-[44%] flex flex-col items-start mt-2 md:mt-0">
            {/* Eyebrow */}
            <div className="flex items-center gap-2 sm:gap-3.5 text-[9px] sm:text-[11px] font-medium tracking-[0.24em] sm:tracking-[0.34em] uppercase text-[#141413]/85 whitespace-nowrap">
              <span>LIMITED</span>
              <svg viewBox="0 0 24 24" className="w-2 h-2 sm:w-2.5 sm:h-2.5 fill-[#141413]" aria-hidden="true">
                <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
              </svg>
              <span>EXCLUSIVE</span>
              <svg viewBox="0 0 24 24" className="w-2 h-2 sm:w-2.5 sm:h-2.5 fill-[#141413]" aria-hidden="true">
                <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
              </svg>
              <span>BOLD</span>
            </div>

            {/* Mobile Stacked 2-Line Title (< 768px): THE WILD / WITHIN */}
            <div className="mt-2.5 md:hidden flex flex-col items-start select-none">
              <img
                src="/assets/wild/wild-title-top.png"
                alt="THE WILD"
                draggable={false}
                loading="eager"
                decoding="async"
                className="w-[58vw] max-w-[260px] h-auto object-contain drop-shadow-[0_10px_18px_rgba(20,20,19,0.22)] select-none"
              />
              <img
                src="/assets/wild/wild-title-bot.png"
                alt="WITHIN"
                draggable={false}
                loading="eager"
                decoding="async"
                className="w-[46vw] max-w-[205px] h-auto -mt-1 ml-2 object-contain drop-shadow-[0_10px_18px_rgba(20,20,19,0.22)] select-none"
              />
            </div>

            {/* Desktop Wide Title (>= 768px): THE WILD WITHIN */}
            <div className="hidden md:block mt-2 w-full max-w-[520px] select-none">
              <img
                src="/assets/wild/wild-title.png"
                alt="THE WILD WITHIN"
                draggable={false}
                loading="eager"
                decoding="async"
                className="w-full h-auto object-contain drop-shadow-[0_14px_26px_rgba(20,20,19,0.22)] select-none"
              />
            </div>

            {/* 4-Point Star Hairline Divider */}
            <div className="mt-2.5 mb-3.5 md:mb-5 w-full max-w-[230px] sm:max-w-[300px] md:max-w-[420px] flex items-center gap-3 md:gap-4">
              <span className="flex-1 h-px bg-[#141413]/35" />
              <svg viewBox="0 0 24 24" className="w-3 h-3 md:w-3.5 md:h-3.5 fill-[#141413]" aria-hidden="true">
                <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
              </svg>
              <span className="flex-1 h-px bg-[#141413]/35" />
            </div>

            {/* Editorial Copy */}
            <div className="max-w-[220px] sm:max-w-[300px] md:max-w-[450px] font-editorial text-[16px] sm:text-[19px] md:text-[22px] leading-[1.34] md:leading-[1.38] text-[#141413]/92">
              <p>More than just clothing — a mindset.</p>
              <p className="mt-1.5">
                Made for the <em className="italic font-semibold">rare</em>, the{' '}
                <em className="italic font-semibold">bold</em>, and the{' '}
                <em className="italic font-semibold">different</em>.
              </p>
            </div>

            {/* Luxury Wipe CTA Button */}
            <div className="mt-5 md:mt-7">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="btn-luxury-wipe group px-4 py-3 md:px-7 md:py-3.5 flex items-center gap-3 md:gap-4 text-[9px] md:text-[10px] tracking-[0.22em] md:tracking-[0.26em] uppercase cursor-pointer shadow-[0_14px_28px_rgba(20,20,19,0.18)]"
              >
                <span className="relative z-10 flex items-center gap-3 md:gap-4">
                  <span>EXPLORE COLLECTION</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* LAYER 6: Crisp Bottom Obsidian Glass 4-Pillar Feature Bar */}
        <div className="relative z-20 w-full bg-gradient-to-t from-[#0b0b0a] via-[#0b0b0a]/88 to-[#0b0b0a]/65 backdrop-blur-md border-t border-[#f4f1ea]/18">
          <span aria-hidden="true" className="absolute left-1/2 -top-[5px] -translate-x-1/2 px-2">
            <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-[#f4f1ea]" aria-hidden="true">
              <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
            </svg>
          </span>

          <div className="mx-auto max-w-[1440px] px-4 sm:px-10 lg:px-14 py-3.5 md:py-4 grid grid-cols-2 lg:grid-cols-4 gap-y-2.5 gap-x-3 lg:gap-0">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`group flex items-center justify-start lg:justify-center gap-2.5 sm:gap-3.5 px-1 sm:px-5 ${
                    idx < PILLARS.length - 1 ? 'lg:border-r lg:border-[#f4f1ea]/18' : ''
                  }`}
                >
                  <span className="flex items-center justify-center size-7 sm:size-8 text-[#f4f1ea]/90 group-hover:text-[#d8b06a] transition-colors duration-300 shrink-0">
                    <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[1.6]" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-[9px] sm:text-[11px] font-semibold tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#f4f1ea] truncate">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[9.5px] sm:text-[11px] leading-tight text-[#f4f1ea]/70">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 1/1 Collection Modal */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="HAWLX 1/1 Collection"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#141413]/72 backdrop-blur-md"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="animate-modal-enter relative w-full max-w-5xl max-h-[88vh] overflow-y-auto bg-[#e9e4dc] text-[#141413] border border-[#141413]/25 p-6 sm:p-10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#141413]/15">
              <div>
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#5f5951]">
                  HAWLX ATELIER · ONE OF ONE
                </p>
                <h2 className="mt-1 font-editorial text-3xl sm:text-4xl">The Wild Within Drop</h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close collection"
                className="size-9 border border-[#141413]/25 flex items-center justify-center hover:bg-[#141413] hover:text-[#f4f1ea] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {COLLECTION_PIECES.map((piece) => {
                const reserved = !!reservedIds[piece.id];
                return (
                  <div key={piece.id} className="group flex flex-col">
                    <div className="relative aspect-[4/5] bg-[#dcd6cb]/50 border border-[#141413]/12 p-4 flex items-center justify-center overflow-hidden">
                      <img
                        src={piece.image}
                        alt={piece.name}
                        className="max-h-full w-auto object-contain drop-shadow-[0_18px_28px_rgba(20,20,19,0.2)] transition-transform duration-500 group-hover:scale-106"
                      />
                      <span className="absolute top-2.5 left-2.5 text-[8px] tracking-[0.2em] uppercase text-[#5f5951]">
                        {piece.edition}
                      </span>
                    </div>
                    <div className="mt-3 mb-3 flex items-baseline justify-between gap-2">
                      <h3 className="font-editorial text-[19px] leading-tight">{piece.name}</h3>
                      <span className="text-[11px] tabular-nums font-medium">{piece.price}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setReservedIds((prev) => ({ ...prev, [piece.id]: !prev[piece.id] }))
                      }
                      className="mt-auto w-full py-2 text-[9px] tracking-[0.22em] uppercase border border-[#141413]/30 hover:bg-[#141413] hover:text-[#f4f1ea] transition-colors cursor-pointer"
                    >
                      {reserved ? 'Reserved ✓' : 'Request 1/1'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
