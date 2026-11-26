import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { CAP_EXAMPLES } from '../data/opicapsData';
import {
  clampCarouselIndex,
  getVisibleCountForWidth,
  nextCarouselIndex,
  prevCarouselIndex,
} from '../utils/landingLogic';
import { ShowcaseImage } from './ShowcaseImage';

export function CapExamplesSection() {
  const [visibleCount, setVisibleCount] = useState<number>(() =>
    typeof window !== 'undefined' ? getVisibleCountForWidth(window.innerWidth) : 3,
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      const nextCount = getVisibleCountForWidth(window.innerWidth);
      setVisibleCount(nextCount);
      setCurrentIndex((prev) => clampCarouselIndex(prev, CAP_EXAMPLES.length, nextCount));
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isPaused) {
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setCurrentIndex((prev) => nextCarouselIndex(prev, CAP_EXAMPLES.length, visibleCount));
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [isPaused, visibleCount]);

  const handlePrev = () => {
    setCurrentIndex((prev) => prevCarouselIndex(prev, CAP_EXAMPLES.length, visibleCount));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => nextCarouselIndex(prev, CAP_EXAMPLES.length, visibleCount));
  };

  const displayIndex = String(currentIndex + 1).padStart(2, '0');
  const totalLabel = String(CAP_EXAMPLES.length).padStart(2, '0');

  return (
    <section
      id="examples"
      className="py-14 sm:py-20 border-t border-[#3E2A1E]/10 scroll-mt-20"
      aria-label="Custom cycling cap examples"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight [text-wrap:balance]">
              Custom cap examples
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#3E2A1E] leading-relaxed">
              Real custom caps we&apos;ve made for solo riders, crews, and clubs—each one tailored to their own colors and story.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="text-sm font-semibold text-[#3E2A1E] tabular-nums mr-1">
              {displayIndex} / {totalLabel}
            </span>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume auto-slide' : 'Pause auto-slide'}
              aria-pressed={isPaused}
              className="w-11 h-11 rounded-xl border border-[#3E2A1E]/20 bg-[#FFFDF9] hover:bg-[#EFE7DA] text-[#3E2A1E] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E2A1E]"
            >
              {isPaused ? (
                <Play className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous cap example"
              className="w-11 h-11 rounded-xl border border-[#3E2A1E]/20 bg-[#FFFDF9] hover:bg-[#EFE7DA] text-[#111111] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E2A1E]"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next cap example"
              className="w-11 h-11 rounded-xl border border-[#3E2A1E]/20 bg-[#FFFDF9] hover:bg-[#EFE7DA] text-[#111111] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E2A1E]"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          className="overflow-hidden -mx-2.5 pb-2"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          data-testid="cap-examples-carousel"
          data-current-index={currentIndex}
        >
          <div
            className="flex transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
            style={{
              transform: `translateX(-${currentIndex * (100 / visibleCount)}%)`,
            }}
          >
            {CAP_EXAMPLES.map((cap) => (
              <div
                key={cap.id}
                className="shrink-0 px-2.5"
                style={{ width: `${100 / visibleCount}%` }}
              >
                <div className="h-full rounded-2xl bg-[#FFFDF9] border border-[#3E2A1E]/14 shadow-sm overflow-hidden flex flex-col">
                  <div className="relative w-full aspect-square bg-white overflow-hidden">
                    <div className="absolute inset-3 flex items-center justify-center">
                      <ShowcaseImage
                        src={cap.src}
                        alt={cap.alt}
                        fallbackTitle={cap.title}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>
                  <div className="px-4 py-3.5 border-t border-[#3E2A1E]/10 bg-[#FFFDF9]">
                    <p className="font-display font-bold text-sm sm:text-base text-[#111111] truncate">
                      {cap.title}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
