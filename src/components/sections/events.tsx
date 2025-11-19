'use client';

import React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import { Calendar, Clock } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';

const content = {
  en: {
    sectionTitle: 'Events & Workshops',
    sectionSubtitle: 'Join us for upcoming talks, support groups, and community events.',
    registerButton: 'Register Now',
    events: [
      {
        id: 1,
        title: 'Parenting with Neurodiversity',
        date: 'October 26, 2024',
        time: '2:00 PM - 4:00 PM',
        description: 'A workshop offering strategies and support for parents of neurodivergent children. Connect with experts and other families.',
        imageId: 'event-neurodiversity-workshop',
      },
      {
        id: 2,
        title: 'Community Welcome Potluck',
        date: 'November 15, 2024',
        time: '5:00 PM - 7:00 PM',
        description: 'Join us for a community potluck to welcome new Hispanic families to Alberta. Share food, stories, and build connections.',
        imageId: 'event-community-potluck',
      },
      {
        id: 3,
        title: 'Mental Health & Well-being Talk',
        date: 'December 5, 2024',
        time: '7:00 PM - 8:30 PM',
        description: 'An informative session with a mental health professional on managing stress and fostering well-being.',
        imageId: 'event-mental-health-talk',
      },
    ]
  },
  es: {
    sectionTitle: 'Eventos y Talleres',
    sectionSubtitle: 'Únase a nosotros para próximas charlas, grupos de apoyo y eventos comunitarios.',
    registerButton: 'Registrarse Ahora',
    events: [
      {
        id: 1,
        title: 'Crianza con Neurodiversidad',
        date: '26 de Octubre, 2024',
        time: '2:00 PM - 4:00 PM',
        description: 'Un taller que ofrece estrategias y apoyo para padres de niños neurodivergentes. Conéctese con expertos y otras familias.',
        imageId: 'event-neurodiversity-workshop',
      },
      {
        id: 2,
        title: 'Potluck de Bienvenida Comunitaria',
        date: '15 de Noviembre, 2024',
        time: '5:00 PM - 7:00 PM',
        description: 'Únase a nosotros para un potluck comunitario para dar la bienvenida a las nuevas familias hispanas a Alberta. Comparta comida, historias y establezca conexiones.',
        imageId: 'event-community-potluck',
      },
      {
        id: 3,
        title: 'Charla sobre Salud Mental y Bienestar',
        date: '5 de Diciembre, 2024',
        time: '7:00 PM - 8:30 PM',
        description: 'Una sesión informativa con un profesional de la salud mental sobre el manejo del estrés y el fomento del bienestar.',
        imageId: 'event-mental-health-talk',
      },
    ]
  }
};


export function EventsSection() {
  const { language } = useLanguage();
  const t = content[language];
  const imagePlaceholders = PlaceHolderImages;
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);

  React.useEffect(() => {
    if (!api) {
      return;
    }
    setCurrent(api.selectedScrollSnap());
    api.on('select', () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <section id="events" className="py-16 md:py-24 bg-secondary">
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
            {t.events.map((event) => {
              const image = imagePlaceholders.find((p) => p.id === event.imageId);
              return (
                <CarouselItem key={event.id} className="pl-4 md:basis-1/2 lg:basis-1/3">
                  <div className="p-1 h-full">
                    <Card className="overflow-hidden shadow-lg h-full flex flex-col hover:shadow-xl transition-shadow duration-300 bg-background">
                      {image && (
                        <div className="relative h-56 w-full">
                          <Image
                            src={image.imageUrl}
                            alt={event.title}
                            fill
                            className="object-cover"
                            data-ai-hint={image.imageHint}
                          />
                        </div>
                      )}
                      <CardHeader>
                        <CardTitle className="font-headline text-xl text-foreground">{event.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="flex flex-col flex-grow p-6 pt-0">
                        <div className="flex-grow">
                          <div className="flex items-center gap-2 text-sm text-foreground/80 mb-2">
                            <Calendar className="h-4 w-4 text-primary" />
                            <span>{event.date}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-foreground/80 mb-4">
                            <Clock className="h-4 w-4 text-primary" />
                            <span>{event.time}</span>
                          </div>
                          <CardDescription className="text-foreground/90">{event.description}</CardDescription>
                        </div>
                        <Button className="mt-6 w-full bg-primary hover:bg-primary/90 text-primary-foreground">{t.registerButton}</Button>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>
        <div className="flex justify-center gap-2 mt-8">
          {t.events.map((_, index) => (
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
