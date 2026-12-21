import React from 'react';
import { Container } from '../layout/Container';
import { ValueGrid } from '../ui/ValueGrid';

/** The promise, said once. */
export const ValuesSection: React.FC = () => (
  <section className="py-20 bg-white" aria-labelledby="values-heading">
    <Container>
      <h2 id="values-heading" className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 tracking-tight">
        How we work with you
      </h2>
      <ValueGrid />
    </Container>
  </section>
);
