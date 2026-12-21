'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, Phone } from 'lucide-react';
import { Container } from './Container';
import { SECTION_IDS, COMPANY_PHONE, COMPANY_PHONE_DISPLAY } from '../../constants';

const navLinks = [
  { href: '/services', label: 'Services' },
  { href: '/ai-app-rescue', label: 'AI App Rescue' },
  { href: '/portfolio', label: 'Our Work' },
  { href: `/#${SECTION_IDS.OUR_PROCESS}`, label: 'Our Process' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/es', label: 'Español' },
];

export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <Container>
        <div className="flex justify-between items-center h-16 md:h-24">
          <div className="flex items-center">
            <Link href="/" aria-label="Tech Build Dreams home">
              <Image
                src="/logo.png"
                alt="Tech Build Dreams LLC"
                width={446}
                height={112}
                priority
                className="h-10 md:h-16 w-auto"
              />
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-600 hover:text-gray-900 font-medium"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`tel:${COMPANY_PHONE}`}
              className="flex items-center gap-1.5 text-gray-900 font-semibold hover:text-blue-700"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {COMPANY_PHONE_DISPLAY}
            </a>
            <Link
              href="/contact"
              className="bg-blue-700 text-white px-6 py-2 rounded-full hover:bg-blue-800 font-medium"
            >
              Let&rsquo;s Talk
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <a
              href={`tel:${COMPANY_PHONE}`}
              aria-label={`Call ${COMPANY_PHONE_DISPLAY}`}
              className="flex items-center gap-1 text-sm font-semibold text-blue-700"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Call
            </a>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </Container>

      {isMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-gray-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              className="block bg-blue-600 text-white px-6 py-2 rounded-full text-center font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              Let&rsquo;s Talk
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
