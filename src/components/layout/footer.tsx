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
    <footer id="contact" className="bg-accent text-accent-foreground">
      <div className="container mx-auto px-4 py-12 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-start">
             <Link href="#home" className="flex items-center gap-2 mb-4">
                <Image src="https://i.ibb.co/gLvfr4cp/HISEN-logo.png" alt="HISEN Logo" width={180} height={50} className="object-contain" />
             </Link>
             <div className="flex gap-4 mt-6">
                <Link href="#" aria-label="Twitter"><Twitter className="h-6 w-6 hover:text-primary transition-colors" /></Link>
                <Link href="#" aria-label="Facebook"><Facebook className="h-6 w-6 hover:text-primary transition-colors" /></Link>
                <Link href="#" aria-label="Instagram"><Instagram className="h-6 w-6 hover:text-primary transition-colors" /></Link>
             </div>
          </div>
          
          <div className="md:col-span-2">
            <h3 className="font-headline text-xl font-bold mb-4 text-white">Contact Us</h3>
            <p className="mb-6 text-sm text-gray-300">
              For any inquiries, please reach out to the appropriate department. We are here to help.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {contactEmails.map((contact) => (
                <a key={contact.address} href={`mailto:${contact.address}`} className="flex items-center gap-3 group">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-bold text-white">{contact.label}</p>
                    <p className="text-sm text-gray-300 group-hover:underline">{contact.address}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-600 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {currentYear} HISEN – Hispanic Inclusion & Support Network Society. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
