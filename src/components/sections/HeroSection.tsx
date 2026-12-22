import React from 'react';
import Link from 'next/link';
import { Calendar, Phone, Star, ArrowRight } from 'lucide-react';
import { Container } from '../layout/Container';
import { BookCallLink } from '../ui/BookCallLink';
import { FounderCard } from '../ui/FounderCard';
import { COMPANY_PHONE, COMPANY_PHONE_DISPLAY } from '../../constants';
import { proof, playStoreSummary } from '../../data/proof';
import { WEBSITE_FROM } from '../../data/pricing';

export const HeroSection: React.FC = () => (
  <section className="pt-12 pb-16 md:pt-24 md:pb-24 bg-white">
    <Container>
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-12 lg:gap-16 items-center">
        <div>
          <p className="text-base md:text-lg text-gray-600 font-medium mb-4">
            Missing calls? Website stuck in 2015? AI-built app that stopped working?
          </p>

          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-[1.05] tracking-tight">
            Your business, found on Google, booked, and answered.
          </h1>

          <p className="text-lg md:text-xl text-gray-600 mb-8 leading-relaxed max-w-2xl">
            Tech Build Dreams builds websites, AI receptionists, and automations for small businesses,
            plus rescue for apps built with AI tools. A written quote before any work starts. English or Spanish.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 mb-4">
            <BookCallLink className="bg-blue-700 text-white px-7 py-4 rounded-full font-semibold hover:bg-blue-800 transition-colors flex items-center justify-center">
              <Calendar className="w-5 h-5 mr-2" aria-hidden="true" />
              Book a free 15-min call
            </BookCallLink>
            <a
              href={`tel:${COMPANY_PHONE}`}
              className="border border-gray-300 text-gray-900 px-7 py-4 rounded-full font-semibold hover:border-blue-700 hover:text-blue-700 transition-colors flex items-center justify-center"
            >
              <Phone className="w-5 h-5 mr-2" aria-hidden="true" />
              Call {COMPANY_PHONE_DISPLAY}
            </a>
          </div>
          <p className="text-sm text-gray-500 mb-10">
            {WEBSITE_FROM}{' '}
            · No hourly billing · No pressure. If we&rsquo;re not the right fit, we&rsquo;ll tell you.
          </p>

          <ul className="flex flex-col gap-2 text-sm text-gray-600">
            <li>
              <a
                href={proof.google.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-gray-900"
              >
                <Star className="w-4 h-4 text-amber-500 fill-amber-500" aria-hidden="true" />
                <span>
                  <strong className="text-gray-900">{proof.google.rating}</strong> on Google (
                  {proof.google.reviewCount} reviews)
                </span>
              </a>
            </li>
            <li>
              <a
                href={proof.tablaJaladora.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gray-900"
              >
                <strong className="text-gray-900">{proof.tablaJaladora.name}</strong> (our app):{' '}
                {playStoreSummary(proof.tablaJaladora, 'en')}
              </a>
            </li>
            <li>
              <Link href="/portfolio/flexdash" className="inline-flex items-center hover:text-gray-900">
                <strong className="text-gray-900">{proof.flexDash.name}</strong> (our app),{' '}
                {proof.flexDash.summary}
                <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>

        <FounderCard preload />
      </div>
    </Container>
  </section>
);
