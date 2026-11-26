import { CTA_ANCHOR_ID, BRAND_NAME } from '../data/opicapsData';
import { scrollToAnchor } from '../utils/landingLogic';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-[#F6F1E7]/95 backdrop-blur-sm border-b border-[#3E2A1E]/12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-xl font-extrabold tracking-tight text-[#111111] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3E2A1E] rounded-sm"
        >
          {BRAND_NAME}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-[#3E2A1E]">
          <a
            href="#why-us"
            className="hover:text-[#111111] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Why Us
          </a>
          <a
            href="#examples"
            className="hover:text-[#111111] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Examples
          </a>
          <a
            href="#how-to-order"
            className="hover:text-[#111111] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            How to Order
          </a>
          <a
            href="#reviews"
            className="hover:text-[#111111] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Reviews
          </a>
          <a
            href="#faq"
            className="hover:text-[#111111] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            FAQ
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={() => scrollToAnchor(CTA_ANCHOR_ID)}
            className="px-4 py-2 text-sm font-semibold text-[#FFFDF9] bg-[#3E2A1E] hover:bg-[#2C1D14] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E2A1E]"
          >
            See Pricing
          </button>
        </div>
      </div>
    </header>
  );
}
