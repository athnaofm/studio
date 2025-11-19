import Link from 'next/link';
import Image from 'next/image';
import { Mail, Twitter, Facebook, Instagram } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const contactEmails = [
    { label: 'General Info', address: 'info@hisennet.org' },
    { label: 'Support', address: 'support@hisennet.org' },
    { label: 'Admin', address: 'admin@hisennet.org' },
    { label: 'Treasury', address: 'treasury@hisennet.org' },
  ];

  return (
    <footer id="footer" className="bg-accent text-accent-foreground py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Left Column: Logo and Socials */}
          <div className="md:col-span-1 flex flex-col items-start gap-6">
            <Link href="#home">
              <Image src="https://i.ibb.co/1G1SFQtr/9a5045d9-2bf3-48cd-8a1c-ef1be3dd0d59.png" alt="HISEN Logo" width={200} height={56} className="object-contain" />
            </Link>
            <p className="text-sm text-foreground/80 max-w-xs">
              Building Bridges of Inclusion and Hope for Hispanic families in Alberta.
            </p>
            <div className="flex gap-4">
              <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5 hover:text-primary transition-colors" /></Link>
              <Link href="#" aria-label="Facebook"><Facebook className="h-5 w-5 hover:text-primary transition-colors" /></Link>
              <Link href="#" aria-label="Instagram"><Instagram className="h-5 w-5 hover:text-primary transition-colors" /></Link>
            </div>
          </div>
          
          {/* Right Column: Contact Info */}
          <div className="md:col-span-2">
            <h3 className="font-headline text-xl font-bold mb-2 text-foreground">Contact Us</h3>
            <p className="text-foreground/80 mb-6">For any inquiries, please reach out to the appropriate department. We are here to help.</p>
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
          <p>&copy; {currentYear} HISEN – Hispanic Inclusion & Support Network Society. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
