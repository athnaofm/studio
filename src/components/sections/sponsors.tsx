'use client';

import { Card, CardContent } from '@/components/ui/card';
import Image from 'next/image';
import { useLanguage } from '@/context/language-context';

const content = {
  en: {
    sectionTitle: 'Our Valued Sponsors',
    sectionSubtitle: 'We are grateful for the generous support of our community partners.',
    sponsors: [
      {
        name: 'Multicultural Health Brokers',
        logoUrl: 'https://i.ibb.co/ZRSp61Q3/555-1-1.png',
        description: 'Supporting newcomer family health and settlement services.',
      },
      {
        name: 'Heavenzy',
        logoUrl: 'https://i.ibb.co/Gvf8D0rv/heavenzy.jpg',
        description: 'Partnering with HISEN to empower Hispanic families.',
      },
      {
        name: 'Arroyo Constructions',
        logoUrl: 'https://i.ibb.co/GQDJ4Kqn/Arroyo-Construction.png',
        description: 'Building community infrastructure for families in Alberta.',
      },
    ],
  },
  es: {
    sectionTitle: 'Nuestros Valiosos Patrocinadores',
    sectionSubtitle: 'Agradecemos el generoso apoyo de nuestros socios comunitarios.',
    sponsors: [
      {
        name: 'Multicultural Health Brokers',
        logoUrl: 'https://i.ibb.co/ZRSp61Q3/555-1-1.png',
        description: 'Apoyando la salud de las familias recién llegadas y los servicios de asentamiento.',
      },
      {
        name: 'Heavenzy',
        logoUrl: 'https://i.ibb.co/Gvf8D0rv/heavenzy.jpg',
        description: 'Asociándose con HISEN para empoderar a las familias hispanas.',
      },
      {
        name: 'Arroyo Constructions',
        logoUrl: 'https://i.ibb.co/GQDJ4Kqn/Arroyo-Construction.png',
        description: 'Construyendo infraestructura comunitaria para las familias en Alberta.',
      },
    ],
  },
};

export function SponsorsSection() {
  const { language } = useLanguage();
  const t = content[language];

  return (
    <section id="sponsors" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6 max-w-5xl">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">{t.sectionTitle}</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            {t.sectionSubtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.sponsors.map((sponsor) => (
            <Card key={sponsor.name} className="h-full bg-secondary text-center flex flex-col items-center justify-start p-8 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className="relative w-24 h-24 rounded-full overflow-hidden mb-6 border-4 border-primary/20">
                <Image src={sponsor.logoUrl} alt={`${sponsor.name} logo`} fill className="object-contain" />
              </div>
              <CardContent className="p-0">
                <h3 className="font-headline text-2xl font-bold text-primary">{sponsor.name}</h3>
                <p className="mt-2 text-sm text-foreground/80">{sponsor.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
