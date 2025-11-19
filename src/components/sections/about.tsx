import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Globe, Award, Eye, Building, TrendingUp, Target, Binoculars } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const values: { name: string; icon: LucideIcon }[] = [
  { name: 'Inclusion', icon: Users },
  { name: 'Cultural Respect', icon: Globe },
  { name: 'Dignity', icon: Award },
  { name: 'Transparency', icon: Eye },
  { name: 'Community', icon: Building },
  { name: 'Empowerment', icon: TrendingUp },
];

export function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background text-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">About HISEN</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">
            We are a nonprofit organization dedicated to supporting Hispanic families in Alberta.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col text-center items-center p-6 bg-secondary">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-accent mb-4">
              <Target className="w-10 h-10 text-primary" />
            </div>
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-foreground">Our Mission</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-foreground/90">
                We accompany and strengthen Hispanic families in Alberta by providing guidance and equitable access to health, education, child development, neurodiversity, and community resource services.
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col text-center items-center p-6 bg-secondary">
             <div className="flex items-center justify-center w-20 h-20 rounded-full bg-accent mb-4">
              <Binoculars className="w-10 h-10 text-primary" />
            </div>
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-foreground">Our Vision</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-foreground/90">
                A community where all Hispanic families can access the supports necessary for their well-being, inclusion, and full development without barriers.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16">
          <h3 className="font-headline text-2xl md:text-3xl font-bold text-center text-foreground mb-8">Our Values</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {values.map((value) => (
              <div key={value.name} className="flex flex-col items-center">
                <div className="flex items-center justify-center w-16 h-16 rounded-full bg-accent mb-3">
                    <value.icon className="w-8 h-8 text-primary" />
                </div>
                <span className="font-semibold text-foreground">{value.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
