'use client';

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Star } from 'lucide-react';
import React from 'react';
import { useLanguage } from '@/context/language-context';

const content = {
  en: {
    sectionTitle: 'Stories & Testimonials',
    sectionSubtitle: 'Every family has a story. Here we honor their voices and their journey.',
    testimonials: [
      {
        id: 1,
        name: 'The Rodriguez Family',
        avatarId: 'testimonial-avatar-1',
        quote: "HISEN was a light in our path. When we arrived in Alberta, we felt lost. Their team guided us with the school system and helped our son get the support he needed. We are eternally grateful.",
      },
      {
        id: 2,
        name: 'Maria G.',
        avatarId: 'testimonial-avatar-2',
        quote: "Finding support that understands our culture and language was crucial. HISEN not only helped us navigate the health system but also made us feel part of a community. Thank you for everything!",
      },
      {
        id: 3,
        name: 'Carlos and Sofia P.',
        avatarId: 'testimonial-avatar-3',
        quote: "The neurodiversity support program has been a game-changer for our family. The guidance for our daughter's autism diagnosis was compassionate and incredibly helpful. We finally feel understood and supported.",
      },
    ]
  },
  es: {
    sectionTitle: 'Historias y Testimonios',
    sectionSubtitle: 'Cada familia tiene una historia. Aquí honramos sus voces y su viaje.',
    testimonials: [
      {
        id: 1,
        name: 'La Familia Rodríguez',
        avatarId: 'testimonial-avatar-1',
        quote: "HISEN fue una luz en nuestro camino. Cuando llegamos a Alberta, nos sentíamos perdidos. Su equipo nos guió con el sistema escolar y ayudó a nuestro hijo a obtener el apoyo que necesitaba. Estamos eternamente agradecidos.",
      },
      {
        id: 2,
        name: 'Maria G.',
        avatarId: 'testimonial-avatar-2',
        quote: "Encontrar apoyo que entienda nuestra cultura e idioma fue crucial. HISEN no solo nos ayudó a navegar el sistema de salud, sino que también nos hizo sentir parte de una comunidad. ¡Gracias por todo!",
      },
      {
        id: 3,
        name: 'Carlos y Sofia P.',
        avatarId: 'testimonial-avatar-3',
        quote: "El programa de apoyo a la neurodiversidad ha cambiado las reglas del juego para nuestra familia. La orientación para el diagnóstico de autismo de nuestra hija fue compasiva e increíblemente útil. Finalmente nos sentimos comprendidos y apoyados.",
      },
    ]
  }
};

export function TestimonialsSection() {
  const { language } = useLanguage();
  const t = content[language];
  const imagePlaceholders = PlaceHolderImages;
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
    <section id="testimonials" className="py-16 md:py-24 bg-background">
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
          className="w-full max-w-xl md:max-w-4xl mx-auto"
        >
          <CarouselContent>
            {t.testimonials.map((testimonial) => {
              const avatar = imagePlaceholders.find(p => p.id === testimonial.avatarId);
              return (
                <CarouselItem key={testimonial.id} className="md:basis-1/2 lg:basis-1/1">
                  <div className="p-1">
                    <Card className="overflow-hidden shadow-lg bg-secondary">
                      <CardContent className="flex flex-col items-center justify-center p-8 text-center">
                        {avatar && (
                          <Image
                            src={avatar.imageUrl}
                            alt={`Avatar of ${testimonial.name}`}
                            width={80}
                            height={80}
                            className="rounded-full mb-4 border-4 border-primary/50"
                            data-ai-hint={avatar.imageHint}
                          />
                        )}
                        <div className="flex gap-1 text-primary mb-4">
                            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-current" />)}
                        </div>
                        <p className="italic text-foreground/90 mb-4">&ldquo;{testimonial.quote}&rdquo;</p>
                        <p className="font-bold font-headline text-foreground">{testimonial.name}</p>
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
          {t.testimonials.map((_, index) => (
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
