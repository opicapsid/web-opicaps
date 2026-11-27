import { ArrowDown } from 'lucide-react';
import { BRAND_NAME, CTA_ANCHOR_ID, HERO_IMAGE_SRC } from '../data/opicapsData';
import { useRegionalPrice } from '../hooks/useRegionalPrice';
import { scrollToAnchor } from '../utils/landingLogic';
import { ShowcaseImage } from './ShowcaseImage';

export function HeroSection() {
  const regionalPrice = useRegionalPrice();

  return (
    <section id="top" className="py-12 sm:py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-semibold text-[#3E2A1E] tracking-wide mb-4">
              {BRAND_NAME} <span aria-hidden="true">·</span> Specialist in Custom Cycling Caps
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-extrabold text-[#111111] leading-[1.08] tracking-tight [text-wrap:balance] mb-5">
              Custom Cycling Caps, Made Your Way
            </h1>

            <p className="text-lg sm:text-xl text-[#3E2A1E] leading-relaxed max-w-xl mb-8">
              Single pieces welcome. Your design, your style.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToAnchor(CTA_ANCHOR_ID)}
                className="cta-whatsapp-btn inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl text-base tracking-wide whitespace-nowrap shrink-0 cursor-pointer shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
              >
                <span>ORDER NOW</span>
                <ArrowDown className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-[#3E2A1E]/15 flex flex-wrap items-center gap-x-2 sm:gap-x-3 gap-y-1.5 text-[13px] sm:text-sm text-[#3E2A1E]">
              <span className="font-semibold text-[#111111] tabular-nums whitespace-nowrap">
                {regionalPrice.label}
              </span>
              <span aria-hidden="true" className="text-[#3E2A1E]/50">·</span>
              <span className="whitespace-nowrap">Free design help</span>
              <span aria-hidden="true" className="hidden sm:inline text-[#3E2A1E]/50">·</span>
              <span className="whitespace-nowrap">No minimum order</span>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="w-full rounded-2xl overflow-hidden border border-[#3E2A1E]/15 bg-[#FFFDF9] shadow-md">
              <ShowcaseImage
                src={HERO_IMAGE_SRC}
                alt="Cyclist wearing a custom patterned OPICAPS cycling cap in light blue, yellow waves, and red chevron stripes against a warm cream backdrop"
                fallbackTitle="OPICAPS Custom Cycling Cap"
                className="w-full h-full min-h-[280px] lg:min-h-[420px] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
