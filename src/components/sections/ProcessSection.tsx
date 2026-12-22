import React from 'react';
import { Container } from '../layout/Container';
import { SectionHeader } from '../layout/SectionHeader';
import { SECTION_IDS } from '../../constants';
import { continuity, processSteps } from '../../data/siteData';

export const ProcessSection: React.FC = () => (
  <section id={SECTION_IDS.OUR_PROCESS} className="py-20 bg-white">
    <Container>
      <SectionHeader
        title="How We Work Together"
        subtitle="A written quote, milestones you approve, and custom software you own. If the scope changes, we agree on it in writing first."
      />

      <div className="grid md:grid-cols-4 gap-8">
        {processSteps.map((step, index) => (
          <div key={index} className="text-center">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-4">
              {step.step}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h3>
            <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 max-w-3xl mx-auto rounded-2xl border border-gray-200 bg-gray-50 p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{continuity.title}</h3>
        <p className="text-gray-700 mb-4">{continuity.intro}</p>
        <ul className="list-disc pl-5 space-y-2 text-gray-700 mb-6">
          {continuity.promises.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <p className="font-medium text-gray-900 mb-2">{continuity.responseTitle}</p>
        <ul className="space-y-1 text-gray-700">
          {continuity.responseTimes.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </Container>
  </section>
);
