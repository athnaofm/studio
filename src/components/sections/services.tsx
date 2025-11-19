'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { LifeBuoy, BrainCircuit, School, HeartPulse, Users } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import React from 'react';
import { useLanguage } from '@/context/language-context';

const content = {
  en: {
    sectionTitle: 'Programs & Services',
    sectionSubtitle: 'We offer a range of culturally-sensitive services to empower Hispanic families.',
    services: [
      {
        icon: LifeBuoy,
        title: 'Support Line & Family Support',
        description: 'Resource navigation, social programs, appointments, and general assistance.',
      },
      {
        icon: BrainCircuit,
        title: 'Neurodiversity & Child Development',
        description: 'Support for Autism, delays, FSCD/PUF, school meetings, and IEP/ISP.',
      },
      {
        icon: School,
        title: 'Education & School Support',
        description: 'Communication with schools, cultural adaptation, and family participation.',
      },
      {
        icon: HeartPulse,
        title: 'Family Health & Well-being',
        description: 'Mental health resources, support groups, and referrals.',
      },
      {
        icon: Users,
        title: 'Community Integration',
        description: 'Support for newcomers, external referrals, and network-building.',
      },
    ]
  },
  es: {
    sectionTitle: 'Programas y Servicios',
    sectionSubtitle: 'Ofrecemos una gama de servicios culturalmente sensibles para empoderar a las familias hispanas.',
    services: [
      {
        icon: LifeBuoy,
        title: 'Línea de Apoyo y Apoyo Familiar',
        description: 'Navegación de recursos, programas sociales, citas y asistencia general.',
      },
      {
        icon: BrainCircuit,
        title: 'Neurodiversidad y Desarrollo Infantil',
        description: 'Apoyo para Autismo, retrasos, FSCD/PUF, reuniones escolares e IEP/ISP.',
      },
      {
        icon: School,
        title: 'Educación y Apoyo Escolar',
        description: 'Comunicación con las escuelas, adaptación cultural y participación familiar.',
      },
      {
        icon: HeartPulse,
        title: 'Salud y Bienestar Familiar',
        description: 'Recursos de salud mental, grupos de apoyo y referencias.',
      },
      {
        icon: Users,
        title: 'Integración Comunitaria',
        description: 'Apoyo para recién llegados, referencias externas y creación de redes.',
      },
    ]
  }
};

export function ServicesSection() {
  const { language } = useLanguage();
  const t = content[language];
  const [api, setApi] = React.useState<CarouselApi>()
  const [current, setCurrent] = React.useState(0)
 
  React.useEffect(() => {
    if (!api) {
      return
    }
 
    setCurrent(api.selectedScrollSnap())
 
    api.on("select", () => {
      setCurrent(api.selectedScrollSnap())
    })
  }, [api])

  return (
    <section id="services" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">{t.sectionTitle}</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">
            {t.sectionSubtitle}
          </p>
        </div>
        <Carousel
          setApi={setApi}
          opts={{
            align: 'start',
            loop: true,
          }}
          className="w-full max-w-sm md:max-w-2xl lg:max-w-5xl xl:max-w-6xl mx-auto"
        >
          <CarouselContent className="-ml-4">
            {t.services.map((service, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                 <div className="p-1 h-full">
                    <Card className="text-center bg-background flex flex-col items-center p-6 shadow-lg hover:shadow-xl hover:-translate-y-2 transition-all duration-300 h-full">
                        <div className="mb-4 text-primary">
                            <service.icon className="w-12 h-12" />
                        </div>
                        <CardHeader className="p-0 mb-2">
                            <CardTitle className="font-headline text-xl text-foreground">{service.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="p-0">
                            <p className="text-foreground/80 text-sm">{service.description}</p>
                        </CardContent>
                    </Card>
                 </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
        <div className="flex justify-center gap-2 mt-8">
          {t.services.map((_, index) => (
            <button
              key={index}
              onClick={() => api?.scrollTo(index)}
              className={`h-2 w-2 rounded-full transition-colors ${
                current === index ? 'bg-primary' : 'bg-primary/30'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
