'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Phone, Calendar, MessageCircle } from 'lucide-react';
import { BookCallLink } from '../ui/BookCallLink';
import { COMPANY_PHONE } from '../../constants';
import { BOOKING_HREF } from '../../lib/booking';
import { localizedBookingHref, whatsappHref } from '../../lib/contact';
import { actionBarLabels, localeFromPath } from '../../lib/locale';

/** Sticky bottom bar on phones: WhatsApp, Call and Book, always in reach. */
export const MobileActionBar: React.FC = () => {
  const locale = localeFromPath(usePathname());
  const labels = actionBarLabels(locale);
  return (
    <div className="fixed bottom-0 inset-x-0 z-40 md:hidden border-t border-gray-200 bg-white/95 backdrop-blur px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="grid grid-cols-[auto_auto_1fr] gap-2">
        <a
          href={whatsappHref(locale)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-full bg-[#1f7a4d] px-4 py-3 text-sm font-semibold text-white"
        >
          <MessageCircle className="w-4 h-4" aria-hidden="true" />
          {labels.whatsapp}
        </a>
        <a
          href={`tel:${COMPANY_PHONE}`}
          className="flex items-center justify-center gap-1.5 rounded-full border border-gray-300 px-4 py-3 text-sm font-semibold text-gray-900"
        >
          <Phone className="w-4 h-4" aria-hidden="true" />
          {labels.call}
        </a>
        <BookCallLink href={localizedBookingHref(BOOKING_HREF, locale)} className="flex items-center justify-center gap-1.5 rounded-full bg-blue-700 px-3 py-3 text-sm font-semibold text-white text-center leading-tight">
          <Calendar className="w-4 h-4 flex-shrink-0" aria-hidden="true" />
          {labels.book}
        </BookCallLink>
      </div>
    </div>
  );
};
