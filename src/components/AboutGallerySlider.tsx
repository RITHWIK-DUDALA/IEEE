"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";
import { aboutGallerySlides, GallerySlide } from "@/data/about-gallery";

type AboutGallerySliderProps = {
  slides?: GallerySlide[];
  intervalMs?: number;
};

const PLACEHOLDER_ACCENTS = [
  "from-[#FF6B4A]/15 via-black/60 to-[#00A3FF]/15",
  "from-[#00A3FF]/15 via-black/60 to-white/10",
  "from-white/10 via-black/60 to-[#10B981]/15",
  "from-[#FBBF24]/15 via-black/60 to-[#FF6B4A]/15",
];

export default function AboutGallerySlider({
  slides = aboutGallerySlides,
  intervalMs = 3500,
}: AboutGallerySliderProps) {
  const [active, setActive] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = slides.length;

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setActive((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setActive((prev) => (prev - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(goNext, intervalMs);
    return () => clearInterval(timer);
  }, [goNext, intervalMs, isPaused, total]);

  if (total === 0) return null;

  return (
    <div
      className="relative w-full h-[320px] sm:h-[400px] lg:h-[460px] rounded-2xl overflow-hidden bg-white/[0.03] backdrop-blur-xl border border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.1)] group select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
        const diff = touchStartX.current - endX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) goNext();
          else goPrev();
        }
        touchStartX.current = null;
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Community photo gallery"
    >
      {/* Sliding Track */}
      <div
        className="flex h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(-${active * 100}%)` }}
      >
        {slides.map((slide, idx) => (
          <div key={slide.id} className="relative w-full h-full shrink-0 overflow-hidden">
            {slide.src ? (
              <>
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={idx === 0}
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />
              </>
            ) : (
              <div
                className={`w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br ${
                  PLACEHOLDER_ACCENTS[idx % PLACEHOLDER_ACCENTS.length]
                }`}
              >
                <div className="w-14 h-14 rounded-2xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-white/60 mb-4 backdrop-blur-md">
                  <ImageIcon className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-[3px] text-[#00A3FF] mb-2">
                  {slide.tag || `Photo ${String(idx + 1).padStart(2, "0")}`}
                </span>
                <p className="text-lg font-semibold text-white mb-1">{slide.alt}</p>
                <p className="text-xs font-mono text-white/45">
                  Waiting for image • public/gallery/
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Left / Right Controls */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 border border-white/15 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-black/70 border border-white/15 backdrop-blur-md flex items-center justify-center text-white/80 hover:text-white transition-all opacity-90 sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </>
      )}

      {/* Bottom Caption & Slide Dots */}
      <div className="absolute inset-x-0 bottom-0 z-20 p-4 sm:p-5 flex items-end justify-between gap-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
        <div className="min-w-0">
          {slides[active]?.tag && (
            <span className="block text-[10px] font-mono uppercase tracking-[3px] text-[#FF6B4A] mb-1">
              {slides[active].tag}
            </span>
          )}
          <p className="text-xs sm:text-sm text-white/85 truncate">
            {slides[active]?.caption || slides[active]?.alt}
          </p>
        </div>

        {total > 1 && (
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] font-mono text-white/50 mr-1 hidden sm:inline">
              {String(active + 1).padStart(2, "0")}/{String(total).padStart(2, "0")}
            </span>
            <div className="flex items-center gap-1.5">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActive(idx)}
                  aria-label={`Go to photo ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === active
                      ? "w-6 bg-[#FF6B4A]"
                      : "w-1.5 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
