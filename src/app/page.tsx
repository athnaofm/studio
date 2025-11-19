'use client';

import { HeroSection } from '@/components/sections/hero';
import { AboutSection } from '@/components/sections/about';
import { ServicesSection } from '@/components/sections/services';
import { TestimonialsSection } from '@/components/sections/testimonials';
import { FaqSection } from '@/components/sections/faq';
import { ContactSection } from '@/components/sections/contact';
import { EventsSection } from '@/components/sections/events';
import { GuidesSection } from '@/components/sections/guides';
import { useLanguage } from '@/context/language-context';
import { SponsorsSection } from '@/components/sections/sponsors';

const faqContent = {
  en: [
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
  ],
  es: [
    {
      question: '¿Qué es HISEN?',
      answer:
        'HISEN (Sociedad de Red de Apoyo e Inclusión Hispana) es una organización sin fines de lucro que acompaña, guía y fortalece a las familias hispanas en Alberta, brindando apoyo cultural y lingüísticamente accesible.',
    },
    {
      question: '¿Qué servicios ofrecen?',
      answer:
        'Ofrecemos una gama de servicios que incluyen una Línea de Apoyo, Apoyo Familiar Integral, orientación sobre Neurodiversidad y Desarrollo Infantil, Apoyo Educativo y Escolar, recursos para la Salud y el Bienestar Familiar, e Integración Comunitaria.',
    },
    {
      question: '¿Quién puede usar sus servicios?',
      answer:
        'Nuestros servicios están diseñados para familias hispanas en Alberta que necesitan apoyo para navegar los sistemas de salud, educación, servicios comunitarios y desarrollo familiar.',
    },
    {
      question: '¿Cómo puedo participar o apoyar a HISEN?',
      answer:
        'Puedes participar como voluntario, donando o asociándote con nosotros. Utiliza el formulario de contacto o las direcciones de correo electrónico en el pie de página para obtener más información sobre cómo puedes contribuir.',
    },
  ]
};

export default function Home() {
  const { language } = useLanguage();
  const faqItems = faqContent[language];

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
