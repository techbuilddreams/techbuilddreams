import React from 'react';
import Link from 'next/link';
import { ExternalLink } from 'lucide-react';
import type { Customer } from '../../types';
import { PortfolioShot } from './PortfolioShot';

/** One project card, shared by the home section and /portfolio so the two can't drift. */
export const PortfolioCard: React.FC<{ customer: Customer; heading?: 'h3' | 'h4' }> = ({
  customer,
  heading: Heading = 'h3',
}) => (
  <article className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-xl border border-gray-100 hover:border-blue-200 hover:shadow-lg transition-all">
    <PortfolioShot customer={customer} className="mb-6" />
    <span className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium mb-4">
      {customer.category}
    </span>
    <Heading className="text-2xl font-bold text-gray-900 mb-3">{customer.name}</Heading>
    <p className="text-gray-700 mb-6 leading-relaxed">{customer.description}</p>
    <div className="flex flex-wrap gap-4">
      {customer.hasDetailPage && (
        <Link
          href={`/portfolio/${customer.slug}`}
          className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700"
        >
          Read case study →
        </Link>
      )}
      <a
        href={customer.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center text-gray-500 hover:text-blue-700"
      >
        {customer.handedOff ? 'Their current site' : 'Visit site'}
        <ExternalLink className="w-4 h-4 ml-1" aria-hidden="true" />
      </a>
    </div>
  </article>
);
