import React from 'react';
import Link from 'next/link';
import { BOOKING_HREF } from '../../lib/booking';
import { isExternalHref } from '../../lib/contact';

interface BookCallLinkProps {
  children: React.ReactNode;
  className?: string;
  /** Defaults to the configured booking page; injectable for tests. */
  href?: string;
}

/** The one place that knows where booking lives (calendar or contact page). */
export const BookCallLink: React.FC<BookCallLinkProps> = ({ children, className = '', href = BOOKING_HREF }) =>
  isExternalHref(href) ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
