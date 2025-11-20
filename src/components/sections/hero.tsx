'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { useLanguage } from '@/context/language-context';

const content = {
  en: {
    supertitle: 'Puentes de Esperanza',
    title: 'Building Bridges of Inclusion and Hope',
    subtitle: 'HISEN accompanies, guides, and strengthens Hispanic families in Alberta, providing culturally and linguistically accessible support.',
    primaryAction: 'Our Services',
    secondaryAction: 'Get Involved'
  },
  es: {
    supertitle: 'Puentes de Esperanza',
    title: 'Construyendo Puentes de Inclusión y Esperanza',
    subtitle: 'HISEN acompaña, guía y fortalece a las familias hispanas en Alberta, brindando apoyo cultural y lingüísticamente accesible.',
    primaryAction: 'Nuestros Servicios',
    secondaryAction: 'Involúcrese'
  }
};

export function HeroSection() {
  const { language } = useLanguage();
  const t = content[language];
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section id="home" className="relative h-[85vh] min-h-[600px] w-full flex items-center justify-center text-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-contain -z-10"
          priority
          data-ai-hint={heroImage.imageHint}
          style={{ backgroundColor: '#2a2a24' }}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/40 to-transparent -z-10"></div>
      
      <div className="text-foreground px-4">
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold drop-shadow-lg">
          {t.supertitle}
        </h1>
        <p className="font-headline mt-2 text-xl md:text-2xl font-semibold text-primary drop-shadow-md">
          {t.title}
        </p>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto drop-shadow-md text-foreground/90">
          {t.subtitle}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="#services">{t.primaryAction}</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-accent/50 border-primary text-foreground hover:bg-accent/80">
            <Link href="/contact">{t.secondaryAction}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
