'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users, Globe, Award, Eye, Building, TrendingUp, Target, Binoculars } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

const values: { name: string; icon: LucideIcon }[] = [
  { name: 'Inclusion', icon: Users },
  { name: 'Cultural Respect', icon: Globe },
  { name: 'Dignity', icon: Award },
  { name: 'Transparency', icon: Eye },
  { name: 'Community', icon: Building },
  { name: 'Empowerment', icon: TrendingUp },
];

const content = {
  en: {
    title: 'About HISEN',
    subtitle: 'We are a nonprofit organization dedicated to supporting Hispanic families in Alberta.',
    missionTitle: 'Our Mission',
    missionText: 'We accompany and strengthen Hispanic families in Alberta by providing guidance, culturally respectful support, and equitable access to health, education, child development, neurodiversity, and community resource services. We strive to empower families to navigate complex systems with confidence, advocate effectively for their children, and access the programs and supports that best meet their needs. Through personalized assistance, education, and community connection, we help families feel seen, understood, and capable of building strong foundations for their future.',
    visionTitle: 'Our Vision',
    visionText: 'A community where all Hispanic families in Alberta can access the services and resources they need for their well-being, inclusion, and full development without barriers. We envision a society where language, culture, or immigration status does not prevent families from thriving. By fostering collaboration, advocacy, and understanding between families, schools, healthcare providers, and community organizations, we aim to create an environment where every family feels empowered, supported, and able to realize their potential.',
    valuesTitle: 'Our Values',
    values: [
      { name: 'Inclusion' },
      { name: 'Cultural Respect' },
      { name: 'Dignity' },
      { name: 'Transparency' },
      { name: 'Community' },
      { name: 'Empowerment' },
    ]
  },
  es: {
    title: 'Sobre HISEN',
    subtitle: 'Somos una organización sin fines de lucro dedicada a apoyar a las familias hispanas en Alberta.',
    missionTitle: 'Nuestra Misión',
    missionText: 'Acompañamos y fortalecemos a las familias hispanas en Alberta brindando orientación, apoyo culturalmente respetuoso y acceso equitativo a servicios de salud, educación, desarrollo infantil, neurodiversidad y recursos comunitarios. Nos esforzamos por empoderar a las familias para que naveguen sistemas complejos con confianza, aboguen eficazmente por sus hijos y accedan a los programas y apoyos que mejor satisfagan sus necesidades. A través de asistencia personalizada, educación y conexión comunitaria, ayudamos a las familias a sentirse vistas, comprendidas y capaces de construir bases sólidas para su futuro.',
    visionTitle: 'Nuestra Visión',
    visionText: 'Una comunidad donde todas las familias hispanas en Alberta puedan acceder a los servicios y recursos que necesitan para su bienestar, inclusión y pleno desarrollo sin barreras. Visualizamos una sociedad donde el idioma, la cultura o el estatus migratorio no impidan que las familias prosperen. Al fomentar la colaboración, la abogacía y el entendimiento entre familias, escuelas, proveedores de atención médica y organizaciones comunitarias, nuestro objetivo es crear un entorno en el que cada familia se sienta empoderada, apoyada y capaz de realizar su potencial.',
    valuesTitle: 'Nuestros Valores',
    values: [
      { name: 'Inclusión' },
      { name: 'Respeto Cultural' },
      { name: 'Dignidad' },
      { name: 'Transparencia' },
      { name: 'Comunidad' },
      { name: 'Empoderamiento' },
    ]
  }
};

const valueIcons: { [key: string]: LucideIcon } = {
  'Inclusion': Users,
  'Cultural Respect': Globe,
  'Dignity': Award,
  'Transparency': Eye,
  'Community': Building,
  'Empowerment': TrendingUp,
  'Respeto Cultural': Globe,
};


export function AboutSection() {
  const { language } = useLanguage();
  const t = content[language];
  const avalues = t.values.map(v => ({...v, icon: valueIcons[v.name] || Users}));

  return (
    <section id="about" className="py-16 md:py-24 bg-background text-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">{t.title}</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">
            {t.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col text-center items-center p-6 bg-secondary">
            <div className="flex items-center justify-center w-20 h-20 rounded-full bg-accent mb-4">
              <Target className="w-10 h-10 text-primary" />
            </div>
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-foreground">{t.missionTitle}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-foreground/90">
                {t.missionText}
              </p>
            </CardContent>
          </Card>
          <Card className="shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col text-center items-center p-6 bg-secondary">
             <div className="flex items-center justify-center w-20 h-20 rounded-full bg-accent mb-4">
              <Binoculars className="w-10 h-10 text-primary" />
            </div>
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-foreground">{t.visionTitle}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-foreground/90">
                {t.visionText}
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-16">
          <h3 className="font-headline text-2xl md:text-3xl font-bold text-center text-foreground mb-8">{t.valuesTitle}</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {avalues.map((value) => (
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
