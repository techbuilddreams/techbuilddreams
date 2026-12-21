import React from 'react';
import { ICONS } from './icons';
import { values } from '../../data/siteData';

/** The working promises, rendered the same everywhere (home + About). */
export const ValueGrid: React.FC = () => (
  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
    {values.map((value) => {
      const Icon = ICONS[value.icon];
      return (
        <div key={value.title}>
          <Icon className="w-6 h-6 text-blue-700 mb-3" strokeWidth={1.5} aria-hidden="true" />
          <h3 className="font-semibold text-gray-900 mb-1">{value.title}</h3>
          <p className="text-gray-600">{value.description}</p>
        </div>
      );
    })}
  </div>
);
