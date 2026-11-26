/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CapExamplesSection } from './components/CapExamplesSection';
import { FaqSection } from './components/FaqSection';
import { FinalCtaSection } from './components/FinalCtaSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowToOrderSection } from './components/HowToOrderSection';
import { Navbar } from './components/Navbar';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhyOrderSection } from './components/WhyOrderSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F6F1E7] text-[#111111] flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <WhyOrderSection />
        <CapExamplesSection />
        <HowToOrderSection />
        <TestimonialsSection />
        <FinalCtaSection />
        <FaqSection />
      </main>
      <Footer />
    </div>
  );
}
