import React from 'react';
import { Mail, Phone, Calendar, MapPin, Languages, MessageCircle } from 'lucide-react';
import { Container } from '../layout/Container';
import { BookCallLink } from '../ui/BookCallLink';
import { SECTION_IDS, COMPANY_EMAIL, COMPANY_PHONE, COMPANY_PHONE_DISPLAY } from '../../constants';
import { hoursLabel } from '../../data/business';
import { ContactForm } from './ContactForm';
import { whatsappHref } from '../../lib/contact';


export const ContactSection: React.FC = () => {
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
              <p className="flex items-start">
                <Phone className="w-5 h-5 mr-3 mt-0.5 text-blue-700" strokeWidth={1.5} aria-hidden="true" />
                <span>
                  <a href={`tel:${COMPANY_PHONE}`} className="font-medium text-gray-900 hover:text-blue-700">
                    {COMPANY_PHONE_DISPLAY}
                  </a>
                  <span className="block text-sm text-gray-600">
                    Shender answers · {hoursLabel()}
                  </span>
                </span>
              </p>
              <p className="flex items-center">
                <MessageCircle className="w-5 h-5 mr-3 text-blue-700" strokeWidth={1.5} aria-hidden="true" />
                <a href={whatsappHref('en')} target="_blank" rel="noopener noreferrer" className="font-medium text-gray-900 hover:text-blue-700">
                  Message us on WhatsApp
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

          <ContactForm />
        </div>
      </Container>
    </section>
  );
};
