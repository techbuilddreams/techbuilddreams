import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Container } from '../layout/Container';

/** Home-page bridge for people stuck with an app built with AI tools. */
export const AiRescueTeaser: React.FC = () => (
  <section className="py-20 bg-blue-950 text-white" aria-labelledby="ai-rescue-teaser">
    <Container maxWidth="4xl">
      <h2 id="ai-rescue-teaser" className="text-3xl md:text-4xl font-bold mb-6 tracking-tight">
        Built it with AI and it stopped working?
      </h2>
      <div className="space-y-4 text-lg text-blue-100 leading-relaxed mb-8">
        <p>
          You built a real app with Lovable, Bolt, Replit, or Cursor. That was the hard part.
        </p>
        <p>Now every fix seems to break something else, and the credits keep burning.</p>
        <p>
          It sounds like you don&rsquo;t need someone to start over. You need someone to find
          what&rsquo;s actually wrong and get it launched.
        </p>
      </div>
      <Link
        href="/ai-app-rescue"
        className="inline-flex items-center bg-white text-blue-950 px-7 py-4 rounded-full font-semibold hover:bg-blue-50 transition-colors"
      >
        See how app rescue works
        <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
      </Link>
      <p className="text-sm text-blue-200 mt-4">
        Your app stays yours. We never ask for your passwords.
      </p>
    </Container>
  </section>
);
