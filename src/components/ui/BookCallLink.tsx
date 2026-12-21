import React from 'react';
import Link from 'next/link';
import { BOOKING_HREF, BOOKING_IS_EXTERNAL } from '../../lib/booking';

interface BookCallLinkProps {
  children: React.ReactNode;
  className?: string;
}

/** The one place that knows where booking lives (calendar or contact page). */
export const BookCallLink: React.FC<BookCallLinkProps> = ({ children, className = '' }) =>
  BOOKING_IS_EXTERNAL ? (
    <a href={BOOKING_HREF} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={BOOKING_HREF} className={className}>
      {children}
    </Link>
  );
