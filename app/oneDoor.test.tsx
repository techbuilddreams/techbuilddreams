import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { metadata as root } from './layout';
import { metadata as es } from './es/page';
import VoicePage, { metadata as voice } from './services/ai-voice-agents/page';
import { ServicesSection } from '../src/components/sections/ServicesSection';

/**
 * Backlog 5 — one entry door. The hero leads with the AI receptionist; what a visitor
 * (or a search snippet) reads next must not contradict it. Rompedor de copy, 2026-12-21.
 */
// Absolutes nobody has verified (a Rompedor already removed one from /es).
const ABSOLUTE = /every (single )?call|never miss|unanswered|100%|nunca (pierdas|se pierde)|todas las llamadas|cada llamada/i;

const descriptions = [
  ['root meta', root.description],
  ['root OG', root.openGraph?.description],
  ['root Twitter', root.twitter?.description],
  ['/es meta', es.description],
] as const;

describe('home snippets match the one door', () => {
  it.each(descriptions)('%s leads with the receptionist, not app rescue', (_, d) => {
    const s = String(d);
    expect(s).toMatch(/receptionist|recepcionista/i);
    expect(s).not.toMatch(/built with AI|AI-built|hecha con IA|broke|2015/i);
    expect(s.search(/receptionist|recepcionista/i)).toBeLessThan(s.search(/website|sitio/i));
    expect(s.length).toBeLessThanOrEqual(160);
  });
});

describe('the page the hero links to keeps the hero promise, no absolutes', () => {
  it('receptionist page H1, descriptions and JSON-LD', () => {
    const html = renderToStaticMarkup(<VoicePage />);
    expect(html.replace(/<[^>]+>/g, ' ')).not.toMatch(ABSOLUTE);
    expect(html).not.toMatch(ABSOLUTE); // JSON-LD lives in a script tag
    expect(String(voice.description)).not.toMatch(ABSOLUTE);
    expect(String(voice.openGraph?.description)).not.toMatch(ABSOLUTE);
  });

  it('services section right under the hero', () => {
    expect(renderToStaticMarkup(<ServicesSection />)).not.toMatch(ABSOLUTE);
  });
});
