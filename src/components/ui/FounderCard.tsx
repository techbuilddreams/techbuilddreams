import React from 'react';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { FounderPhoto } from './FounderPhoto';

export const FounderCard: React.FC = () => (
  <aside className="rounded-3xl border border-gray-200 bg-gray-50 p-8">
    <FounderPhoto />
    <p className="text-lg text-gray-900 leading-relaxed mb-4">
      I&rsquo;m <strong>Shender Ramos</strong>, a senior software engineer with 10+ years shipping
      production apps. AI is how I build faster. I check every change, and you talk to me.
    </p>
    <p className="flex items-start text-sm text-gray-600 mb-6">
      <MapPin className="w-4 h-4 mr-1.5 mt-0.5 shrink-0" aria-hidden="true" />
      Based in Troy, NY · serving the Capital Region and clients across the US
    </p>
    <Link href="/about" className="text-blue-700 font-semibold hover:text-blue-800">
      Meet the founder →
    </Link>
  </aside>
);
