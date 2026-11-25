import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/opicapsData';

export function TestimonialsSection() {
  return (
    <section id="reviews" className="py-14 sm:py-20 border-t border-[#3E2A1E]/10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight [text-wrap:balance]">
            What our riders say
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#3E2A1E] leading-relaxed">
            Real feedback from everyday commuters, Brompton crews, road cyclists, and runners.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {TESTIMONIALS.map((item, index) => {
            const isLastFeatured = index === TESTIMONIALS.length - 1;
            const spanClasses = isLastFeatured ? 'md:col-span-2 lg:col-span-3' : '';

            return (
              <article
                key={item.id}
                className={`${spanClasses} rounded-2xl bg-[#FFFDF9] border border-[#3E2A1E]/14 p-6 sm:p-7 shadow-sm flex flex-col justify-between gap-5`}
              >
                <div>
                  <Quote className="w-5 h-5 text-[#3E2A1E]/45 mb-3" aria-hidden="true" />
                  <p className="text-base sm:text-lg text-[#111111] leading-relaxed font-medium">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-4 border-t border-[#3E2A1E]/10">
                  <p className="font-display font-bold text-base text-[#111111]">{item.name}</p>
                  <p className="text-sm text-[#3E2A1E]">{item.role}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
