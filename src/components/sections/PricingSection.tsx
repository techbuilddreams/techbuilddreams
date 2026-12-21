import React from 'react';
import { Container } from '../layout/Container';
import { BookCallLink } from '../ui/BookCallLink';
import { pricing, formatUsd } from '../../data/pricing';

const cardClass = 'rounded-2xl border border-gray-200 p-8 flex flex-col';

/** Price anchors, said plainly. Numbers come from src/data/pricing.ts only. */
export const PricingSection: React.FC = () => (
  <section className="py-20 bg-gray-50" aria-labelledby="pricing-heading">
    <Container>
      <h2 id="pricing-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
        What it costs
      </h2>
      <p className="text-lg text-gray-600 mb-12 max-w-2xl">
        Real starting points, so you know before you call. No hourly billing.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        <div className={`${cardClass} bg-white`}>
          <h3 className="font-semibold text-gray-900 mb-2">Business website</h3>
          <p className="mb-4">
            <span className="text-sm text-gray-500">from </span>
            <span className="text-4xl font-bold text-gray-900">{formatUsd(pricing.websiteFromUsd)}</span>
          </p>
          <p className="text-gray-600">
            A simple site that shows up on Google and gets you calls. Bigger sites get a written
            quote.
          </p>
        </div>

        <div className={`${cardClass} bg-white`}>
          <h3 className="font-semibold text-gray-900 mb-2">Website care plan</h3>
          <p className="mb-4">
            <span className="text-4xl font-bold text-gray-900">{formatUsd(pricing.carePlanMonthlyUsd)}</span>
            <span className="text-sm text-gray-500">/month</span>
          </p>
          <p className="text-gray-600">
            {pricing.carePlanIncludes} New features are quoted separately.
          </p>
        </div>

        <div className={`${cardClass} bg-white`}>
          <h3 className="font-semibold text-gray-900 mb-2">Apps, AI receptionists &amp; app rescue</h3>
          <p className="mb-4 text-2xl font-bold text-gray-900">Written quote</p>
          <p className="text-gray-600 mb-6">
            After a free 15-minute call, you get the scope and the price in writing before any work
            starts. No hourly billing.
          </p>
          <BookCallLink className="mt-auto text-blue-700 font-semibold hover:text-blue-800">
            Book a free 15-min call →
          </BookCallLink>
        </div>
      </div>
    </Container>
  </section>
);
