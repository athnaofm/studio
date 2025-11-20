'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const content = {
  en: {
    readMore: 'Read More',
    viewAllBlogs: 'View All Blogs',
    newcomerTab: 'Guides for Immigration',
    neurodiverseTab: 'Guides for Autism',
    newcomerTitle: 'Guides for Immigration',
    newcomerSubtitle: 'Practical, supportive articles for families settling in Canada and navigating the education system.',
    newcomerTagline: 'Newcomer Support',
    neurodiverseTitle: 'Guides for Autism',
    neurodiverseSubtitle: 'Practical, supportive articles for families navigating autism and education.',
    neurodiverseTagline: 'Autism • Parenting Tools',
    newcomerGuides: [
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
    ],
    extraNewcomerGuides: [
      {
        title: 'Understanding Your Child’s Rights & Access to Services in Canada',
        preview: 'A guide to your child\'s rights for healthcare, education, and disability support as a newcomer to Canada.',
        slug: 'understanding-child-rights',
        imageId: 'guide-rights-services'
      },
      {
        title: 'Low-Cost & Free Supports While Waiting for Funding',
        preview: 'Discover free and low-cost therapies, programs, and tools available while you wait for funding.',
        slug: 'low-cost-supports',
        imageId: 'guide-low-cost-supports'
      },
      {
        title: 'Communication Tools for Newcomer Parents',
        preview: 'Templates and scripts to help newcomer parents communicate effectively with schools and healthcare providers.',
        slug: 'communication-tools-newcomer',
        imageId: 'guide-communication-tools'
      }
    ],
    neurodiverseGuides: [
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
    ],
    extraNeurodiverseGuides: [
      {
        title: 'Guide to Early Signs of Autism',
        preview: 'Recognize developmental differences early to access support, resources, and tailored care for your child.',
        slug: 'guide-early-signs-autism',
        imageId: 'guide-early-signs'
      },
      {
        title: 'How to Apply for FSCD',
        preview: 'Step-by-step guidance for families to secure funding and services for children with developmental needs in Alberta.',
        slug: 'how-to-apply-fscd',
        imageId: 'guide-fscd-application'
      },
      {
        title: 'Sample Letters for Schools and Doctors',
        preview: 'Templates and examples to communicate your child’s needs effectively with teachers, administrators, and healthcare providers.',
        slug: 'sample-letters',
        imageId: 'guide-sample-letters'
      },
      {
        title: 'Waitlist Information and Appointment Preparation',
        preview: 'Practical tips to manage waitlists, organize appointments, and maximize your child’s access to timely assessments and support.',
        slug: 'waitlist-preparation',
        imageId: 'guide-waitlist-prep'
      },
    ]
  },
  es: {
    readMore: 'Leer Más',
    viewAllBlogs: 'Ver Todos los Blogs',
    newcomerTab: 'Guías de Inmigración',
    neurodiverseTab: 'Guías de Autismo',
    newcomerTitle: 'Guías de Inmigración',
    newcomerSubtitle: 'Artículos prácticos y de apoyo para familias que se establecen en Canadá y navegan el sistema educativo.',
    newcomerTagline: 'Apoyo para Recién Llegados',
    neurodiverseTitle: 'Guías de Autismo',
    neurodiverseSubtitle: 'Artículos prácticos y de apoyo para familias que navegan el autismo y la educación.',
    neurodiverseTagline: 'Autismo • Herramientas para Padres',
    newcomerGuides: [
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
    ],
    extraNewcomerGuides: [
      {
        title: 'Comprendiendo los Derechos de su Hijo y el Acceso a Servicios en Canadá',
        preview: 'A qué tiene derecho su hijo (atención médica, educación y apoyos por discapacidad), sin importar qué tan nuevo sea en el país.',
        slug: 'understanding-child-rights',
        imageId: 'guide-rights-services'
      },
      {
        title: 'Apoyos Gratuitos o de Bajo Costo Mientras Espera Financiamiento',
        preview: 'Terapias, programas y herramientas que puede usar ahora mismo, sin esperar el financiamiento oficial.',
        slug: 'low-cost-supports',
        imageId: 'guide-low-cost-supports'
      },
      {
        title: 'Herramientas de Comunicación para Padres Recién Llegados',
        preview: 'Plantillas simples para ayudarle a hablar con médicos, maestros y proveedores de servicios con confianza.',
        slug: 'communication-tools-newcomer',
        imageId: 'guide-communication-tools'
      }
    ],
    neurodiverseGuides: [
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
    ],
    extraNeurodiverseGuides: [
      {
        title: 'Guía de los Primeros Signos de Autismo',
        preview: 'Reconozca las diferencias de desarrollo temprano para acceder a apoyo, recursos y atención personalizada para su hijo.',
        slug: 'guide-early-signs-autism',
        imageId: 'guide-early-signs'
      },
      {
        title: 'Cómo Aplicar para FSCD',
        preview: 'Guía paso a paso para que las familias obtengan financiamiento y servicios para niños con necesidades de desarrollo en Alberta.',
        slug: 'how-to-apply-fscd',
        imageId: 'guide-fscd-application'
      },
      {
        title: 'Cartas de Muestra para Escuelas y Médicos',
        preview: 'Plantillas y ejemplos para comunicar eficazmente las necesidades de su hijo a maestros, administradores y proveedores de atención médica.',
        slug: 'sample-letters',
        imageId: 'guide-sample-letters'
      },
      {
        title: 'Información sobre Listas de Espera y Preparación de Citas',
        preview: 'Consejos prácticos para gestionar listas de espera, organizar citas y maximizar el acceso de su hijo a evaluaciones y apoyo oportunos.',
        slug: 'waitlist-preparation',
        imageId: 'guide-waitlist-prep'
      },
    ]
  }
};

const GuideCard = ({ guide }: { guide: { title: string; preview: string; slug: string; imageId: string } }) => {
  const image = PlaceHolderImages.find((p) => p.id === guide.imageId);
  const { language } = useLanguage();
  const t = content[language];
  return (
    <Link href={`/blog/${guide.slug}`} className="group block h-full">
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
          <p className="text-foreground/80 text-sm flex-grow mb-4">{guide.preview}</p>
          <Button variant="link" className="p-0 h-auto justify-start text-primary group-hover:underline">
            {t.readMore} <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
};

interface GuidesSectionProps {
  showViewAllButton?: boolean;
  showAllGuides?: boolean;
}

export function GuidesSection({ showViewAllButton = true, showAllGuides = false }: GuidesSectionProps) {
  const { language } = useLanguage();
  const t = content[language];
  const neurodiverseGuides = showAllGuides ? [...t.neurodiverseGuides, ...t.extraNeurodiverseGuides] : t.neurodiverseGuides;
  const newcomerGuides = showAllGuides ? [...t.newcomerGuides, ...t.extraNewcomerGuides] : t.newcomerGuides;

  return (
    <section id="guides" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <Tabs defaultValue="newcomer" className="w-full">
          <TabsList className="grid w-full max-w-lg mx-auto grid-cols-2 mb-12 h-auto p-2">
            <TabsTrigger value="newcomer" className="py-2.5 text-base">{t.newcomerTab}</TabsTrigger>
            <TabsTrigger value="neurodiverse" className="py-2.5 text-base">{t.neurodiverseTab}</TabsTrigger>
          </TabsList>
          
          <TabsContent value="newcomer">
            <div className="text-center mb-12">
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">{t.newcomerTitle}</h2>
                <p className="mt-4 text-lg text-primary font-semibold">{t.newcomerTagline}</p>
                <p className="mt-2 max-w-3xl mx-auto text-foreground/80">
                    {t.newcomerSubtitle}
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto justify-center">
              {newcomerGuides.map((guide) => (
                <GuideCard key={guide.slug} guide={guide} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="neurodiverse">
            <div className="text-center mb-12">
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">{t.neurodiverseTitle}</h2>
                <p className="mt-4 text-lg text-primary font-semibold">{t.neurodiverseTagline}</p>
                <p className="mt-2 max-w-3xl mx-auto text-foreground/80">
                    {t.neurodiverseSubtitle}
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto justify-center">
              {neurodiverseGuides.map((guide) => (
                <GuideCard key={guide.slug} guide={guide} />
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {showViewAllButton && (
          <div className="mt-12 text-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/blog">
                {t.viewAllBlogs} <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
