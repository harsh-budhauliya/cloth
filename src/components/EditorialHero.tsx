import { JaguarBackdrop } from './JaguarBackdrop';

export function EditorialHero() {
  return (
    <section
      aria-label="HOWLX Campaign Hero"
      className="relative w-full h-[72svh] min-h-[500px] sm:h-[80svh] lg:h-[100svh] lg:min-h-[540px] overflow-hidden isolate bg-background text-foreground pt-[64px] flex items-end justify-center"
    >
      {/* Clean Modern Studio Wall Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(62% 62% at 50% 42%, rgba(255,255,255,0.62) 0%, rgba(255,255,255,0) 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden dark:block"
        style={{
          background:
            'radial-gradient(58% 58% at 50% 42%, rgba(255,244,225,0.06) 0%, rgba(0,0,0,0) 72%)',
        }}
      />

      {/* Subtle Jaguar-Rosette Studio Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-[0.045] dark:opacity-[0.08]"
      >
        <JaguarBackdrop variant="ivory" className="dark:hidden" />
        <JaguarBackdrop variant="charcoal" className="hidden dark:block" />
      </div>

      {/* Seamless Curved Studio Infinity-Cove Floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[24%] z-[2] bg-gradient-to-b from-transparent via-black/[0.03] to-black/[0.075] dark:via-white/[0.015] dark:to-black/50"
      />

      {/* HUGE MODERN POSTER LETTERING & LINE BEHIND THE MODEL (z-10) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 pt-[64px] z-10 flex flex-col items-center justify-center select-none overflow-hidden"
      >
        <div className="w-full h-px bg-foreground/15 absolute top-[54%] left-0" />
        <div className="w-full text-center px-2 -mt-4 sm:-mt-8">
          <div className="font-display font-extrabold uppercase tracking-[-0.055em] leading-[0.82] text-[15.2vw] sm:text-[16vw] lg:text-[15.5vw] text-foreground/[0.13] whitespace-nowrap">
            HOWLX
          </div>
          <div className="font-poster uppercase tracking-[0.02em] leading-[0.86] text-[12vw] sm:text-[11.5vw] lg:text-[10vw] poster-outline whitespace-nowrap mt-1 sm:mt-2">
            ONE OF ONE
          </div>
        </div>
      </div>

      {/* CENTERED MODEL PHOTO — TOPMOST LAYER (z-30) */}
      <div className="relative z-30 h-[calc(100%-16px)] max-h-[860px] w-full flex items-end justify-center px-4">
        <div className="relative h-full max-w-full aspect-[1006/1511]">
          {/* Soft Cast Studio Wall Shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-black/18 dark:bg-black/65"
            style={{
              WebkitMaskImage: 'url("/assets/hero/model-seated.webp")',
              maskImage: 'url("/assets/hero/model-seated.webp")',
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
              WebkitMaskPosition: 'bottom center',
              maskPosition: 'bottom center',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
              filter: 'blur(22px)',
              transform: 'translate3d(22px, 10px, 0) skewX(-6deg)',
            }}
          />

          {/* Grounded Floor Shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 left-[6%] right-[12%] h-5 rounded-full bg-black/26 dark:bg-black/80 blur-md"
          />

          <img
            src="/assets/hero/model-seated.webp"
            alt="HOWLX model seated in walnut armchair wearing leopard-fur black denim outfit"
            draggable={false}
            loading="eager"
            decoding="async"
            className="relative z-10 size-full object-contain object-bottom select-none drop-shadow-[0_22px_36px_rgba(0,0,0,0.22)] dark:drop-shadow-[0_28px_46px_rgba(0,0,0,0.78)]"
          />
        </div>
      </div>
    </section>
  );
}
