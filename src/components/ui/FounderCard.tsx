import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin } from 'lucide-react';

/**
 * Set to the founder photo path (e.g. '/images/shender-desk.webp') once a real
 * photo exists. Until then a monogram holds the spot — never a stock photo.
 */
const FOUNDER_PHOTO: string | null = null;

export const FounderCard: React.FC = () => (
  <aside className="rounded-3xl border border-gray-200 bg-gray-50 p-8">
    {FOUNDER_PHOTO ? (
      <Image
        src={FOUNDER_PHOTO}
        alt="Shender Ramos, founder of Tech Build Dreams, at his desk"
        width={480}
        height={480}
        className="w-28 h-28 rounded-2xl object-cover mb-6"
      />
    ) : (
      <div
        data-founder-monogram
        aria-hidden="true"
        className="w-20 h-20 rounded-2xl bg-blue-900 text-white flex items-center justify-center text-2xl font-bold tracking-tight mb-6"
      >
        SR
      </div>
    )}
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
