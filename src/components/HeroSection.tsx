import { useState } from 'react';
import { ClothWindCanvas } from './ClothWindCanvas';
import { LogoWindCanvas } from './LogoWindCanvas';
import { SpinningCdPlayer } from './SpinningCdPlayer';

const SLIDES = ['01', '02'] as const;

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <section
      id="top"
      aria-label="HAWLX Hero"
      className="relative w-full h-[100svh] min-h-[540px] overflow-hidden isolate bg-[#e9e4dc] text-[#141413] pt-16"
    >
      {/* Studio Flowing Black Linen & Basalt Stone Pedestal Backdrop (Full-bleed behind transparent navbar) */}
      <div
        data-howlx-backdrop="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src="/assets/hero/hero-fabric-stage.webp"
          alt=""
          aria-hidden="true"
          draggable={false}
          loading="eager"
          decoding="async"
          className="size-full object-cover object-bottom select-none"
        />
        <ClothWindCanvas src="/assets/hero/hero-fabric-stage.webp" />
      </div>

      {/* PURE CENTERED FABRIC-WAVE EMBLEM + BOTTOM-RIGHT CD + PEDESTAL COUNTER */}
      <div className="relative z-10 mx-auto max-w-[1440px] h-full px-6 sm:px-10 lg:px-14 flex flex-col items-center justify-center">
        <div className="flex flex-col items-center -mt-[38px] sm:-mt-[54px] lg:-mt-[62px] pointer-events-none select-none">
          <div className="flex flex-col items-center mb-1.5">
            <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[#141413]" aria-hidden="true">
              <path d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z" />
            </svg>
            <span className="w-px h-8 sm:h-11 lg:h-12 bg-[#141413]/45 mt-1" />
          </div>

          <LogoWindCanvas
            src="/assets/howlx-logo.png"
            alt="HAWLX"
            className="w-[92vw] sm:w-[80vw] lg:w-[66vw] max-w-[960px] drop-shadow-[0_26px_42px_rgba(0,0,0,0.46)]"
          />
        </div>

        {/* Bottom-Right Luxury Turntable CD Soundtrack Player */}
        <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-10 lg:right-14 z-30">
          <SpinningCdPlayer />
        </div>

        {/* Pure Flat Typography Pedestal Counter */}
        <div className="absolute bottom-4 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center justify-center gap-4 text-[10px] tracking-[0.24em] text-[#f4f1ea] drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
          <button
            type="button"
            onClick={() => {
              setActiveSlide(0);
              document.querySelector('#top')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="tabular-nums opacity-95 hover:opacity-100 cursor-pointer"
          >
            {SLIDES[activeSlide]}
          </button>
          <span className="w-12 sm:w-16 h-px bg-[#f4f1ea]/75" />
          <button
            type="button"
            onClick={() => {
              setActiveSlide(1);
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="tabular-nums opacity-85 hover:opacity-100 cursor-pointer"
          >
            02
          </button>
        </div>
      </div>
    </section>
  );
}
