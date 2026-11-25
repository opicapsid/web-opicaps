import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/opicapsData';
import { isFaqItemOpen, toggleFaqItem } from '../utils/landingLogic';

export function FaqSection() {
  const [openIds, setOpenIds] = useState<string[]>([]);

  const handleToggle = (id: string) => {
    setOpenIds((prev) => toggleFaqItem(prev, id));
  };

  return (
    <section id="faq" className="py-14 sm:py-20 border-t border-[#3E2A1E]/10 scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-12 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight [text-wrap:balance]">
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#3E2A1E]">
            Quick answers before you start chatting with us.
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = isFaqItemOpen(openIds, item.id);
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;

            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#FFFDF9] border border-[#3E2A1E]/14 shadow-sm overflow-hidden"
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggle(item.id)}
                    className="w-full min-h-[60px] px-6 py-4 flex items-center justify-between gap-4 text-left font-display font-bold text-base sm:text-lg text-[#111111] hover:bg-[#EFE7DA]/40 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#3E2A1E]"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#3E2A1E] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="px-6 pb-5 pt-4 text-sm sm:text-base text-[#3E2A1E] leading-relaxed border-t border-[#3E2A1E]/10"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
