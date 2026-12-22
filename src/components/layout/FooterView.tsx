'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { Linkedin, Instagram, Facebook, Youtube, Mail, Phone } from 'lucide-react';
import { Container } from './Container';
import { COMPANY_EMAIL, COMPANY_PHONE, COMPANY_PHONE_DISPLAY, SOCIAL_LINKS } from '../../constants';
import { chromeCopy, localeFromPath, type ChromeCopy } from '../../lib/locale';

const serviceLinks = [
  { href: '/services', label: 'All Services' },
  { href: '/services/web-development', label: 'Custom Web Development' },
  { href: '/services/mobile-apps', label: 'Mobile App Development' },
  { href: '/services/ai-voice-agents', label: 'AI Receptionist & Automation' },
  { href: '/services/fractional-cto', label: 'Fractional CTO & Tech Partner' },
  { href: '/ai-app-rescue', label: 'AI App Rescue' },
];

/**
 * Client so it can read the path (like MobileActionBar). The build label comes in as a
 * prop: VERCEL_GIT_COMMIT_SHA exists only on the server, so computing it here would
 * hydrate to a different string. Same for the year: a page built in 2026 and opened in 2027.
 */
export const FooterView: React.FC<{ buildLabel: string; year: number }> = ({
  buildLabel,
  year,
}) => {
  const locale = localeFromPath(usePathname());
  const copy = chromeCopy(locale);
  return (
    <footer className="bg-gray-900 text-white py-16" lang={locale === 'es' ? 'es' : undefined}>
      <Container>
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="mb-4">
              {/* No reversed lockup exists; the navy wordmark needs a white plate on dark. */}
              <Link
                href={copy.homeHref}
                aria-label={copy.homeLabel}
                data-logo-plate="true"
                className="inline-block bg-white rounded-xl px-4 py-3"
              >
                <Image
                  src="/logo.png"
                  alt="Tech Build Dreams LLC"
                  width={446}
                  height={112}
                  className="h-12 md:h-16 w-auto"
                />
              </Link>
            </div>
            <p className="text-gray-400 mb-6 max-w-md">{copy.footer.blurb}</p>
            <address className="not-italic text-gray-400 space-y-1 mb-6">
              <p className="flex items-center">
                <Mail className="w-4 h-4 mr-2" aria-hidden="true" />
                <a href={`mailto:${COMPANY_EMAIL}`} className="hover:text-white transition-colors">
                  {COMPANY_EMAIL}
                </a>
              </p>
              <p className="flex items-center">
                <Phone className="w-4 h-4 mr-2" aria-hidden="true" />
                <a href={`tel:${COMPANY_PHONE}`} className="hover:text-white transition-colors">
                  {COMPANY_PHONE_DISPLAY}
                </a>
              </p>
              <p>{copy.footer.reach}</p>
            </address>
            <div className="flex items-center gap-4">
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Tech Build Dreams ${copy.footer.socialOn} LinkedIn`}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Tech Build Dreams ${copy.footer.socialOn} Instagram`}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Tech Build Dreams ${copy.footer.socialOn} Facebook`}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Tech Build Dreams ${copy.footer.socialOn} YouTube`}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {locale === 'es' ? (
            <SpanishColumns copy={copy} />
          ) : (
            <>
              <div>
                <h3 className="font-semibold mb-4">Services</h3>
                <ul className="space-y-2 text-gray-400">
                  {serviceLinks.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="hover:text-white transition-colors">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-4">Where we work</h3>
                <p className="text-gray-400">
                  Remote across the US, in person when a project needs it. Including{' '}
                  <Link
                    href="/capital-region"
                    className="hover:text-white underline underline-offset-2"
                  >
                    New York&rsquo;s Capital Region
                  </Link>
                  .{' '}
                  <Link
                    href="/service-areas"
                    className="hover:text-white underline underline-offset-2"
                  >
                    All service areas
                  </Link>
                </p>
                <h3 className="font-semibold mt-6 mb-4">Company</h3>
                <ul className="space-y-2 text-gray-400">
                  <li>
                    <Link href="/about" className="hover:text-white transition-colors">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/portfolio" className="hover:text-white transition-colors">
                      Portfolio
                    </Link>
                  </li>
                  <li>
                    <Link href="/blog" className="hover:text-white transition-colors">
                      Blog
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact" className="hover:text-white transition-colors">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </>
          )}
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>
            &copy; {year} Tech Build Dreams LLC. {copy.footer.tagline}
          </p>
          <p data-build-version="true" className="mt-2 text-xs text-gray-400">
            {buildLabel}
          </p>
        </div>
      </Container>
    </footer>
  );
};

const SpanishColumns: React.FC<{ copy: ChromeCopy }> = ({ copy }) => (
  <>
    <div>
      <h3 className="font-semibold mb-4">{copy.footer.linksTitle}</h3>
      <ul className="space-y-2 text-gray-400">
        {copy.footer.links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} lang={link.lang} className="hover:text-white transition-colors">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
    <div>
      <h3 className="font-semibold mb-4">{copy.footer.whereTitle}</h3>
      <p className="text-gray-400">{copy.footer.where}</p>
    </div>
  </>
);
