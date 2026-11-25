import { Clock, MessageSquareHeart, PackageCheck, Palette, Sparkles } from 'lucide-react';
import { BENEFITS, type BenefitItem } from '../data/opicapsData';

function BenefitIcon({ iconKey }: { iconKey: BenefitItem['iconKey'] }) {
  const iconClass = 'w-5 h-5 text-[#3E2A1E]';
  switch (iconKey) {
    case 'single':
      return <PackageCheck className={iconClass} aria-hidden="true" />;
    case 'free-design':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'no-min':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'fast':
      return <Clock className={iconClass} aria-hidden="true" />;
    case 'consult':
      return <MessageSquareHeart className={iconClass} aria-hidden="true" />;
  }
}

export function WhyOrderSection() {
  return (
    <section id="why-us" className="py-14 sm:py-20 border-t border-[#3E2A1E]/10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight [text-wrap:balance]">
            Why order from us
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#3E2A1E] leading-relaxed">
            Built for everyday riders and cycling crews—no factory minimums, no hidden design fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
          {BENEFITS.map((benefit, index) => {
            const spanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <div
                key={benefit.id}
                className={`${spanClass} rounded-2xl bg-[#FFFDF9] border border-[#3E2A1E]/14 p-6 sm:p-7 shadow-sm flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5`}
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-[#EFE7DA] border border-[#3E2A1E]/12 flex items-center justify-center mb-5">
                    <BenefitIcon iconKey={benefit.iconKey} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#111111] mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#3E2A1E] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
