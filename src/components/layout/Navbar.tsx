'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Menu, X, Phone } from 'lucide-react';
import { Container } from './Container';
import { COMPANY_PHONE, COMPANY_PHONE_DISPLAY } from '../../constants';
import { chromeCopy, localeFromPath } from '../../lib/locale';

/** Speaks the page's language: on /es every link stays on /es except the one labelled English. */
export const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const locale = localeFromPath(usePathname());
  const copy = chromeCopy(locale);
  const navLinks = copy.nav;

  return (
    <nav
      lang={locale === 'es' ? 'es' : undefined}
      className="bg-white border-b border-gray-100 sticky top-0 z-50"
    >
      <Container>
        <div className="flex justify-between items-center h-16 lg:h-20">
          <div className="flex items-center">
            <Link href={copy.homeHref} aria-label={copy.homeLabel}>
              <Image
                src="/logo.png"
                alt="Tech Build Dreams LLC"
                width={446}
                height={112}
                priority
                className="h-10 lg:h-12 w-auto"
              />
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-6 whitespace-nowrap">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                lang={link.lang}
                className="text-gray-600 hover:text-gray-900 font-medium"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={`tel:${COMPANY_PHONE}`}
              className="hidden xl:flex items-center gap-1.5 text-gray-900 font-semibold hover:text-blue-700"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {COMPANY_PHONE_DISPLAY}
            </a>
            <Link
              href={copy.cta.href}
              className="bg-blue-700 text-white px-6 py-2 rounded-full hover:bg-blue-800 font-medium"
            >
              {copy.cta.label}
            </Link>
          </div>

          <div className="lg:hidden flex items-center gap-4">
            <a
              href={`tel:${COMPANY_PHONE}`}
              aria-label={`${copy.callAria} ${COMPANY_PHONE_DISPLAY}`}
              className="flex items-center gap-1 text-sm font-semibold text-blue-700"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              {copy.call}
            </a>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? copy.menuClose : copy.menuOpen}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </Container>

      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-4 space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                lang={link.lang}
                className="block text-gray-600 font-medium"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={copy.cta.href}
              className="block bg-blue-600 text-white px-6 py-2 rounded-full text-center font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              {copy.cta.label}
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
