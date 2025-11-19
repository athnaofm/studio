
import { HeroSection } from '@/components/sections/hero';
import { AboutSection } from '@/components/sections/about';
import { ServicesSection } from '@/components/sections/services';
import { TestimonialsSection } from '@/components/sections/testimonials';
import { FaqSection } from '@/components/sections/faq';
import { ContactSection } from '@/components/sections/contact';
import { EventsSection } from '@/components/sections/events';
import { GuidesSection } from '@/components/sections/guides';
import { SponsorsSection } from '@/components/sections/sponsors';

const faqItems = [
  {
    question: 'What is HISEN?',
    answer:
      'HISEN (Hispanic Inclusion & Support Network Society) is a nonprofit organization that accompanies, guides, and strengthens Hispanic families in Alberta, providing culturally and linguistically accessible support.',
  },
  {
    question: 'What services do you provide?',
    answer:
      'We offer a range of services including a Support Line, Comprehensive Family Support, Neurodiversity & Child Development guidance, Education & School Support, Family Health & Well-being resources, and Community Integration assistance.',
  },
  {
    question: 'Who can use your services?',
    answer:
      'Our services are designed for Hispanic families in Alberta who need support navigating systems of health, education, community services, and family development.',
  },
  {
    question: 'How can I get involved or support HISEN?',
    answer:
      'You can get involved by volunteering, donating, or partnering with us. Please use the contact form or email addresses in the footer to learn more about how you can contribute.',
  },
];

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <GuidesSection />
      <ServicesSection />
      <EventsSection />
      <TestimonialsSection />
      <FaqSection items={faqItems} />
      <ContactSection />
      <SponsorsSection />
    </>
  );
}
