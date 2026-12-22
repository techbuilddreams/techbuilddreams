import React from 'react';
import Link from 'next/link';
import { Container } from '../layout/Container';
import { SectionHeader } from '../layout/SectionHeader';
import { PortfolioCard } from '../ui/PortfolioCard';
import { SECTION_IDS } from '../../constants';
import { homePortfolio, PORTFOLIO_GROUPS } from '../../data/siteData';
import type { Customer } from '../../types';

const Group: React.FC<{ title: string; items: Customer[] }> = ({ title, items }) => (
  <div className="mb-14">
    <h3 className="text-xl font-bold text-gray-900 mb-6">{title}</h3>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {items.map((c) => (
        <PortfolioCard key={c.slug} customer={c} heading="h4" />
      ))}
    </div>
  </div>
);

/** A few of each kind, labelled honestly: work clients paid for vs. products we run ourselves. */
export const CustomersSection: React.FC = () => {
  const { clients, own } = homePortfolio();
  return (
    <section id={SECTION_IDS.CUSTOMERS} className="py-20 bg-white">
      <Container>
        <SectionHeader
          title="Our Work in Action"
          subtitle="Live sites and apps you can open today — some built for clients, some we built and run ourselves."
        />
        <Group title={PORTFOLIO_GROUPS.client.title} items={clients} />
        <Group title={PORTFOLIO_GROUPS.own.title} items={own} />
        <p className="text-center">
          <Link href="/portfolio" className="text-blue-700 font-semibold hover:text-blue-800">
            See all our work →
          </Link>
        </p>
      </Container>
    </section>
  );
};
