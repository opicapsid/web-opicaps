import { BRAND_NAME, WHATSAPP_URL } from '../data/opicapsData';

export function Footer() {
  return (
    <footer className="border-t border-[#3E2A1E]/15 bg-[#EFE7DA]/60 py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <p className="font-display text-lg font-extrabold text-[#111111]">{BRAND_NAME}</p>
          <p className="text-sm text-[#3E2A1E] mt-1">
            Custom Cycling Caps, Made Your Way.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#3E2A1E]">
          <a href="#why-us" className="hover:text-[#111111] transition-colors">
            Why Us
          </a>
          <a href="#examples" className="hover:text-[#111111] transition-colors">
            Examples
          </a>
          <a href="#how-to-order" className="hover:text-[#111111] transition-colors">
            How to Order
          </a>
          <a href="#reviews" className="hover:text-[#111111] transition-colors">
            Reviews
          </a>
          <a href="#faq" className="hover:text-[#111111] transition-colors">
            FAQ
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#111111] hover:underline underline-offset-4"
          >
            WhatsApp +62 856-4574-5345
          </a>
        </div>
      </div>
    </footer>
  );
}
