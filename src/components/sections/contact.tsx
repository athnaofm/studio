'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/language-context';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  subject: z.string().min(2, { message: 'Subject must be at least 2 characters.' }),
  phone: z.string().optional(),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

const content = {
  en: {
    sectionTitle: 'Get Involved & Contact Us',
    sectionSubtitle: 'Join our community support network or send us a message.',
    cardTitle: 'Send a Message',
    cardSubtitle: "We'd love to hear from you!",
    formLabels: {
      name: 'Your Name',
      email: 'Your Email',
      subject: 'Subject',
      phone: 'Your Phone Number (Optional)',
      message: 'Your Message',
    },
    formPlaceholders: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      subject: 'Regarding neurodiversity support...',
      phone: '(123) 456-7890',
      message: 'Tell us how we can help...',
    },
    submitButton: 'Send Message',
    toastTitle: 'Message Sent!',
    toastDescription: 'Thank you for reaching out. We will get back to you soon.',
  },
  es: {
    sectionTitle: 'Involúcrese y Contáctenos',
    sectionSubtitle: 'Únase a nuestra red de apoyo comunitario o envíenos un mensaje.',
    cardTitle: 'Enviar un Mensaje',
    cardSubtitle: '¡Nos encantaría saber de usted!',
    formLabels: {
      name: 'Su Nombre',
      email: 'Su Correo Electrónico',
      subject: 'Asunto',
      phone: 'Su Número de Teléfono (Opcional)',
      message: 'Su Mensaje',
    },
    formPlaceholders: {
      name: 'Juan Pérez',
      email: 'juan.perez@example.com',
      subject: 'Sobre el apoyo a la neurodiversidad...',
      phone: '(123) 456-7890',
      message: 'Díganos cómo podemos ayudar...',
    },
    submitButton: 'Enviar Mensaje',
    toastTitle: '¡Mensaje Enviado!',
    toastDescription: 'Gracias por contactarnos. Nos pondremos en contacto con usted pronto.',
  },
};

export function ContactSection() {
  const { toast } = useToast();
  const { language } = useLanguage();
  const t = content[language];

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      phone: '',
      message: '',
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: t.toastTitle,
      description: t.toastDescription,
    });
    form.reset();
  }

  return (
    <section id="contact" className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-foreground">{t.sectionTitle}</h2>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-foreground/80">
            {t.sectionSubtitle}
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <Card className="shadow-lg bg-background">
            <CardHeader>
              <CardTitle className="font-headline text-2xl text-center text-foreground">{t.cardTitle}</CardTitle>
              <p className="text-center text-foreground/80 pt-2">{t.cardSubtitle}</p>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.formLabels.name}</FormLabel>
                        <FormControl>
                          <Input placeholder={t.formPlaceholders.name} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.formLabels.email}</FormLabel>
                        <FormControl>
                          <Input placeholder={t.formPlaceholders.email} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.formLabels.subject}</FormLabel>
                        <FormControl>
                          <Input placeholder={t.formPlaceholders.subject} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.formLabels.phone}</FormLabel>
                        <FormControl>
                          <Input placeholder={t.formPlaceholders.phone} {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t.formLabels.message}</FormLabel>
                        <FormControl>
                          <Textarea placeholder={t.formPlaceholders.message} className="min-h-[120px]" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <div className="flex justify-center">
                    <Button type="submit" size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground w-full md:w-auto">
                      {t.submitButton}
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
