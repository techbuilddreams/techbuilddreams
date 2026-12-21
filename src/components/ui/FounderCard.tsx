import React from 'react';
import Link from 'next/link';
import { Globe } from 'lucide-react';
import { FounderPhoto } from './FounderPhoto';

/** `preload` only where the card is above the fold (the home hero). */
export const FounderCard: React.FC<{ preload?: boolean }> = ({ preload = false }) => (
  <aside className="rounded-3xl border border-gray-200 bg-gray-50 p-8">
    <FounderPhoto preload={preload} />
    <p className="text-lg text-gray-900 leading-relaxed mb-4">
      I&rsquo;m <strong>Shender Ramos</strong>, a senior software engineer with 10+ years shipping
      production apps. AI is how I build faster. I check every change, and you talk to me.
    </p>
    <p className="flex items-start text-sm text-gray-600 mb-6">
      <Globe className="w-4 h-4 mr-1.5 mt-0.5 shrink-0" aria-hidden="true" />
      Remote across the US · in person when a project needs it
    </p>
    <Link href="/about" className="text-blue-700 font-semibold hover:text-blue-800">
      Meet the founder →
    </Link>
  </aside>
);
