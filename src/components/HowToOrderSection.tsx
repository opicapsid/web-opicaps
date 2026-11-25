import { CRAFT_IMAGE_SRC, ORDER_STEPS } from '../data/opicapsData';
import { ShowcaseImage } from './ShowcaseImage';

export function HowToOrderSection() {
  return (
    <section id="how-to-order" className="py-14 sm:py-20 border-t border-[#3E2A1E]/10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight [text-wrap:balance]">
            Ordering a custom cap is super easy
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#3E2A1E] leading-relaxed">
            Just three steps. Even a base color or a rough doodle on paper is enough to start.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 flex flex-col gap-5">
            {ORDER_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl bg-[#FFFDF9] border border-[#3E2A1E]/14 p-6 sm:p-7 shadow-sm flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6"
              >
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-[#3E2A1E] tabular-nums leading-none shrink-0">
                  {step.number}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-[#111111] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#3E2A1E] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 rounded-2xl overflow-hidden border border-[#3E2A1E]/15 bg-[#FFFDF9] shadow-sm flex flex-col">
              <ShowcaseImage
                src={CRAFT_IMAGE_SRC}
                alt="Collage of real custom OPICAPS cycling caps featuring personalized names, community logos, and colorful patterns"
                fallbackTitle="Real Custom OPICAPS Cycling Caps"
                className="w-full aspect-square object-cover"
              />
              <div className="p-5 sm:p-6 bg-[#FFFDF9] border-t border-[#3E2A1E]/10">
                <p className="font-display font-bold text-base text-[#111111]">
                  From a napkin doodle to a ride-ready cap
                </p>
                <p className="text-sm text-[#3E2A1E] mt-1 leading-relaxed">
                  Send us a quick photo, color reference, or logo sketch on WhatsApp and we take it from there.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
