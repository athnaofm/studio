'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

const content = {
  en: {
    sectionTitle: 'Guides for Newcomers & Neurodiverse Families',
    sectionSubtitle: 'Provide practical, supportive articles for families navigating autism, education, and settling in Canada.',
    tagline: 'Autism • Newcomer Support • Parenting Tools',
    readMore: 'Read More',
    viewAllGuides: 'View All Guides',
    guides: [
      {
        title: 'First Signs of Autism',
        preview: 'Early developmental clues parents can look for and when to seek assessment.',
        slug: 'first-signs-of-autism',
        imageId: 'guide-autism-signs'
      },
      {
        title: 'Autism in Teenage Years',
        preview: 'Understanding communication, emotional changes, and school transitions during adolescence.',
        slug: 'autism-in-teenage-years',
        imageId: 'guide-autism-teen'
      },
      {
        title: 'Newly Arrived in Canada: How to Navigate Services',
        preview: 'Step-by-step support for accessing health, education, and community services as a newcomer family.',
        slug: 'newcomer-navigate-services',
        imageId: 'guide-newcomer'
      },
      {
        title: 'How to Advocate for Your Child in School',
        preview: 'Learn how to communicate with teachers, request supports, and understand your child’s rights.',
        slug: 'advocate-for-your-child',
        imageId: 'guide-advocacy'
      }
    ]
  },
  es: {
    sectionTitle: 'Guías para Recién Llegados y Familias Neurodiversas',
    sectionSubtitle: 'Ofrecemos artículos prácticos y de apoyo para familias que navegan el autismo, la educación y el establecimiento en Canadá.',
    tagline: 'Autismo • Apoyo a Recién Llegados • Herramientas para Padres',
    readMore: 'Leer Más',
    viewAllGuides: 'Ver Todas las Guías',
    guides: [
      {
        title: 'Primeros Signos de Autismo',
        preview: 'Pistas tempranas sobre el desarrollo que los padres pueden observar y cuándo buscar una evaluación.',
        slug: 'first-signs-of-autism',
        imageId: 'guide-autism-signs'
      },
      {
        title: 'Autismo en la Adolescencia',
        preview: 'Comprendiendo la comunicación, los cambios emocionales y las transiciones escolares durante la adolescencia.',
        slug: 'autism-in-teenage-years',
        imageId: 'guide-autism-teen'
      },
      {
        title: 'Recién Llegado a Canadá: Cómo Navegar los Servicios',
        preview: 'Apoyo paso a paso para acceder a servicios de salud, educación y comunitarios como una familia recién llegada.',
        slug: 'newcomer-navigate-services',
        imageId: 'guide-newcomer'
      },
      {
        title: 'Cómo Abogar por su Hijo en la Escuela',
        preview: 'Aprenda a comunicarse con los maestros, solicitar apoyos y comprender los derechos de su hijo.',
        slug: 'advocate-for-your-child',
        imageId: 'guide-advocacy'
      }
    ]
  }
};

export function GuidesSection() {
  const { language } = useLanguage();
  const t = content[language];
  const imagePlaceholders = PlaceHolderImages;

  return (
    <section id="guides" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">{t.sectionTitle}</h2>
          <p className="mt-4 text-lg text-primary font-semibold">{t.tagline}</p>
          <p className="mt-2 max-w-3xl mx-auto text-foreground/80">
            {t.sectionSubtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.guides.map((guide) => {
            const image = imagePlaceholders.find((p) => p.id === guide.imageId);
            return (
              <Link key={guide.slug} href={`/blog/${guide.slug}`} className="group block">
                <Card className="overflow-hidden bg-background shadow-[0_8px_30px_rgb(0,0,0,0.15)] group-hover:shadow-[0_8px_30px_rgb(0,0,0,0.2)] transition-shadow duration-300 flex flex-col h-full">
                  {image && (
                    <div className="relative h-48 w-full">
                      <Image
                        src={image.imageUrl}
                        alt={guide.title}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-headline text-xl h-14 text-foreground">{guide.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col flex-grow">
                    <p className="text-foreground/80 text-sm flex-grow">{guide.preview}</p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/#guides">
              {t.viewAllGuides} <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
