'use client';

import React from 'react';
import { Mail, Phone, Calendar, MapPin, Languages, MessageSquare } from 'lucide-react';
import { Container } from '../layout/Container';
import { BookCallLink } from '../ui/BookCallLink';
import { SECTION_IDS, COMPANY_EMAIL, COMPANY_PHONE, COMPANY_PHONE_DISPLAY } from '../../constants';
import { useContactForm } from '../../hooks/useContactForm';

const inputClass =
  'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white';

export const ContactSection: React.FC = () => {
  const { formData, isSubmitting, submitStatus, statusMessage, updateField, handleSubmit } =
    useContactForm();

  return (
    <section id={SECTION_IDS.CONTACT} className="py-20 bg-white">
      <Container>
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
            Tell us what&rsquo;s slowing your business down
          </h2>
          <p className="text-lg text-gray-600">
            Book a free 15-minute call, call us, or send a message. Whichever is easier for you.
          </p>
        </div>

        <div className="grid md:grid-cols-[1fr_1.3fr] gap-12">
          <div>
            <BookCallLink className="mb-8 inline-flex items-center bg-blue-700 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-800 transition-colors">
              <Calendar className="w-5 h-5 mr-2" aria-hidden="true" />
              Book a free 15-min call
            </BookCallLink>

            <address className="not-italic space-y-5 text-gray-700">
              <p className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-blue-700" strokeWidth={1.5} aria-hidden="true" />
                <a href={`tel:${COMPANY_PHONE}`} className="font-medium text-gray-900 hover:text-blue-700">
                  {COMPANY_PHONE_DISPLAY}
                </a>
              </p>
              <p className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-blue-700" strokeWidth={1.5} aria-hidden="true" />
                <a href={`mailto:${COMPANY_EMAIL}`} className="font-medium text-gray-900 hover:text-blue-700">
                  {COMPANY_EMAIL}
                </a>
              </p>
              <p className="flex items-center">
                <Languages className="w-5 h-5 mr-3 text-blue-700" strokeWidth={1.5} aria-hidden="true" />
                English or Spanish
              </p>
              <p className="flex items-center">
                <MapPin className="w-5 h-5 mr-3 text-blue-700" strokeWidth={1.5} aria-hidden="true" />
                Capital Region, NY · remote across the US
              </p>
            </address>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8">
            <h3 className="text-xl font-semibold text-gray-900 mb-1">Send a message</h3>
            <p className="text-sm text-gray-600 mb-6">We reply within 24 hours. No spam, no pressure.</p>

            {submitStatus !== 'idle' && (
              <div
                role="status"
                className={`mb-6 p-4 rounded-lg ${
                  submitStatus === 'success'
                    ? 'bg-green-100 text-green-800 border border-green-200'
                    : 'bg-red-100 text-red-800 border border-red-200'
                }`}
              >
                {statusMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-2">
                  Your name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-2">
                  What&rsquo;s going on? *
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  className={inputClass}
                  placeholder="In your own words: what should happen, and what happens instead?"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-700 text-white py-4 rounded-full font-semibold hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                <MessageSquare className="w-5 h-5 mr-2" aria-hidden="true" />
                {isSubmitting ? 'Sending…' : 'Send message'}
              </button>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
};
