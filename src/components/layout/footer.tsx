'use client';

import Link from 'next/link';
import { Mail, Twitter, Facebook, Instagram } from 'lucide-react';
import Image from 'next/image';
import { useLanguage } from '@/context/language-context';

const content = {
  en: {
    tagline: 'Building Bridges of Inclusion and Hope for Hispanic families in Alberta.',
    contactTitle: 'Contact Us',
    contactSubtitle: 'For any inquiries, please reach out to the appropriate department. We are here to help.',
    contactLabels: {
      general: 'General Info',
      support: 'Support',
      admin: 'Admin',
      treasury: 'Treasury',
    },
    copyright: 'HISEN – Hispanic Inclusion & Support Network Society. All rights reserved.',
  },
  es: {
    tagline: 'Construyendo Puentes de Inclusión y Esperanza para las familias hispanas en Alberta.',
    contactTitle: 'Contáctenos',
    contactSubtitle: 'Para cualquier consulta, por favor comuníquese con el departamento apropiado. Estamos para ayudar.',
    contactLabels: {
      general: 'Información General',
      support: 'Soporte',
      admin: 'Administración',
      treasury: 'Tesorería',
    },
    copyright: 'HISEN – Hispanic Inclusion & Support Network Society. Todos los derechos reservados.',
  },
};

export function Footer() {
  const { language } = useLanguage();
  const t = content[language];
  const currentYear = new Date().getFullYear();
  
  const contactEmails = [
    { label: t.contactLabels.general, address: 'info@hisennet.org' },
    { label: t.contactLabels.support, address: 'support@hisennet.org' },
    { label: t.contactLabels.admin, address: 'admin@hisennet.org' },
    { label: t.contactLabels.treasury, address: 'treasury@hisennet.org' },
  ];

  return (
    <footer id="footer" className="bg-accent text-accent-foreground py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left Column: Logo and Socials */}
          <div className="md:col-span-1 flex flex-col items-start gap-6">
            <Link href="#home">
              <Image src="https://i.ibb.co/trZZx2Z/hisenlogoo.png" alt="HISEN Logo" width={150} height={40} className="object-contain" />
            </Link>
            <p className="text-sm text-foreground/80 max-w-xs">
              {t.tagline}
            </p>
            <div className="flex gap-4">
              <div aria-label="Twitter"><Twitter className="h-5 w-5" /></div>
              <div aria-label="Facebook"><Facebook className="h-5 w-5" /></div>
              <div aria-label="Instagram"><Instagram className="h-5 w-5" /></div>
            </div>
          </div>
          
          {/* Right Column: Contact Info */}
          <div className="md:col-span-2">
            <h3 className="font-headline text-xl font-bold mb-2 text-foreground">{t.contactTitle}</h3>
            <p className="text-foreground/80 mb-6">{t.contactSubtitle}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6">
              {contactEmails.map((contact) => (
                <a key={contact.address} href={`mailto:${contact.address}`} className="flex items-start gap-3 group">
                  <Mail className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="font-bold text-foreground">{contact.label}</p>
                    <p className="text-sm text-foreground/80 group-hover:underline break-all">{contact.address}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-6 text-center text-sm text-foreground/70">
          <p>&copy; {currentYear} {t.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
