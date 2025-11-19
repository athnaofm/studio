import { HeroSection } from '@/components/sections/hero';
import { AboutSection } from '@/components/sections/about';
import { ServicesSection } from '@/components/sections/services';
import { TestimonialsSection } from '@/components/sections/testimonials';
import { FaqSection } from '@/components/sections/faq';
import { getFaqs } from '@/app/actions';

export default async function Home() {
  const faqItems = await getFaqs();

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <TestimonialsSection />
      <FaqSection items={faqItems} />
    </>
  );
}
