import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  /** Heading id, so the section can point aria-labelledby at it. */
  id?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, id }) => (
  <div className="text-center mb-16">
    <h2 id={id} className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
    <p className="text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>
  </div>
);
