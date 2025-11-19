import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';

export function HeroSection() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero-background');

  return (
    <section id="home" className="relative h-[85vh] min-h-[600px] w-full flex items-center justify-center text-center">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover -z-10"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-accent/80 via-accent/40 to-transparent -z-10"></div>
      
      <div className="text-primary-foreground px-4">
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold drop-shadow-lg">
          Puentes de Esperanza
        </h1>
        <p className="font-headline mt-2 text-xl md:text-2xl font-semibold text-primary drop-shadow-md">
          Building Bridges of Inclusion and Hope
        </p>
        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto drop-shadow-md text-primary-foreground/90">
          HISEN accompanies, guides, and strengthens Hispanic families in Alberta, providing culturally and linguistically accessible support.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="#services">Our Services</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="bg-transparent border-primary text-primary-foreground hover:bg-primary">
            <Link href="#contact">Get Involved</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
