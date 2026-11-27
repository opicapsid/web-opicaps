import { MessageCircle } from 'lucide-react';
import { CTA_ANCHOR_ID, WHATSAPP_URL } from '../data/opicapsData';
import { useRegionalPrice } from '../hooks/useRegionalPrice';
import { trackMetaPixelEvent } from '../utils/landingLogic';

export function FinalCtaSection() {
  const regionalPrice = useRegionalPrice();

  return (
    <section
      id={CTA_ANCHOR_ID}
      className="py-14 sm:py-20 border-t border-[#3E2A1E]/10 scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#FFFDF9] border border-[#3E2A1E]/20 p-8 sm:p-12 lg:p-14 shadow-md text-center">
          <p className="text-sm font-semibold text-[#3E2A1E] tracking-wide mb-3">
            Make your dream cycling cap come true!
          </p>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight [text-wrap:balance] mb-4">
            Ready to make your own cycling cap?
          </h2>

          <p className="text-base sm:text-lg text-[#3E2A1E] leading-relaxed max-w-2xl mx-auto mb-8">
            Free design. Pick your colors and text. Free design consultation, and single pieces are welcome.
          </p>

          <div className="py-6 my-6 border-y border-[#3E2A1E]/12 max-w-xl mx-auto">
            <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#111111] tracking-tight tabular-nums">
              {regionalPrice.label}
            </p>
          </div>

          <p className="text-sm sm:text-base font-medium text-[#3E2A1E] mb-8">
            No minimum order • Free design help • Custom colors, patterns, names &amp; logos
          </p>

          <div className="flex justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackMetaPixelEvent('Contact')}
              className="cta-whatsapp-btn inline-flex items-center justify-center gap-3 px-10 py-4.5 rounded-2xl text-lg tracking-wide whitespace-nowrap shrink-0 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111]"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>ORDER NOW</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
