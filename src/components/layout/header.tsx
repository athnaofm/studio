
'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import { useLanguage } from '@/context/language-context';

const navContent = {
  en: {
    home: 'Home',
    blog: 'Blog',
    about: 'About Us',
    services: 'Services',
    testimonials: 'Testimonials',
    events: 'Events',
    contact: 'Contact',
    faq: 'FAQ',
    sponsors: 'Sponsors',
    getInvolved: 'Get Involved',
    language: 'Español'
  },
  es: {
    home: 'Inicio',
    blog: 'Blog',
    about: 'Nosotros',
    services: 'Servicios',
    testimonials: 'Testimonios',
    events: 'Eventos',
    contact: 'Contacto',
    faq: 'Preguntas',
    sponsors: 'Patrocinadores',
    getInvolved: 'Involúcrese',
    language: 'English'
  },
};

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { language, toggleLanguage } = useLanguage();
  const t = navContent[language];

  const navLinks = [
    { href: '/#home', label: t.home },
    { href: '/#guides', label: t.blog },
    { href: '/#about', label: t.about },
    { href: '/#services', label: t.services },
    { href: '/#events', label: t.events },
    { href: '/#testimonials', label: t.testimonials },
  ];

  const secondaryLinks = [
      { href: '/#faq', label: t.faq },
      { href: '/sponsors', label: t.sponsors },
  ]

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLanguageToggle = () => {
    toggleLanguage();
    setIsOpen(false);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled ? 'bg-background/80 backdrop-blur-sm shadow-md' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/#home" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
          <Image src="https://i.ibb.co/trZZx2Z/hisenlogoo.png" alt="HISEN Logo" width={180} height={50} className="object-contain" />
        </Link>

        <nav className="hidden md:flex items-center gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
            <div className='flex items-center gap-2'>
                <p className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                  <Link href="/#faq">{t.faq}</Link>
                </p>
                <p className="text-sm font-medium text-foreground hover:text-primary transition-colors">
                  <Link href="/sponsors">{t.sponsors}</Link>
                </p>
                <Button variant="ghost" size="sm" className="text-foreground/80 hover:text-primary" onClick={handleLanguageToggle}>
                  <Globe className="mr-2 h-4 w-4" />
                  {t.language}
                </Button>
            </div>
        </nav>

        <div className="flex items-center gap-4">
          <Button asChild className="hidden md:flex bg-primary hover:bg-primary/90 text-primary-foreground">
             <Link href="#contact">{t.getInvolved}</Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-sm">
          <nav className="flex flex-col items-center gap-6 py-8">
            {[...navLinks, ...secondaryLinks].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-lg font-medium text-foreground hover:text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
             <Button variant="ghost" size="sm" className="text-foreground/80 hover:text-primary" onClick={handleLanguageToggle}>
                <Globe className="mr-2 h-4 w-4" />
                {t.language}
            </Button>
            <Button asChild className="mt-4 bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => setIsOpen(false)}>
              <Link href="#contact">{t.getInvolved}</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
