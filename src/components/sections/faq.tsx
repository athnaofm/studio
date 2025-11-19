'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useLanguage } from '@/context/language-context';

type FAQItem = {
  question: string;
  answer: string;
};

interface FaqSectionProps {
  items: FAQItem[];
}

const content = {
  en: {
    title: 'Frequently Asked Questions',
    subtitle: 'Find answers to common questions about our services and organization.',
    noFaqs: 'FAQs are being generated. Please check back soon.',
  },
  es: {
    title: 'Preguntas Frecuentes',
    subtitle: 'Encuentre respuestas a preguntas comunes sobre nuestros servicios y organización.',
    noFaqs: 'Las preguntas frecuentes se están generando. Por favor, vuelva pronto.',
  }
};

export function FaqSection({ items }: FaqSectionProps) {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section id="faq" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">{t.title}</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">
            {t.subtitle}
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          {items && items.length > 0 ? (
            <Accordion type="single" collapsible className="w-full">
              {items.map((item, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-card rounded-lg shadow-sm mb-4 px-6 border-b-0">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline text-foreground">{item.question}</AccordionTrigger>
                  <AccordionContent className="text-foreground/80">
                    {item.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ) : (
            <p className="text-center text-foreground/80">{t.noFaqs}</p>
          )}
        </div>
      </div>
    </section>
  );
}
