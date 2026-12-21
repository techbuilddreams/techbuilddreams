import { describe, it, expect } from 'vitest';
import type { Metadata } from 'next';
import { metadata as mobile } from './services/mobile-apps/page';
import { metadata as web } from './services/web-development/page';
import { metadata as voice } from './services/ai-voice-agents/page';

/**
 * Never remove what Google already ranks us for (owner, 2026-12-21: "si quitamos
 * algo que antes estaba funcionando… lo importante es estar en Google").
 *
 * Each row is a query from Search Console where we sit on page 1, and the words
 * the ranking page must keep in its <title>. Removing one is allowed only by
 * editing this list on purpose, with the GSC numbers that justify it.
 * Source: docs/seo-audit-2026-12.md (3 months to 2026-12-19).
 */
const RANKING: Array<{ query: string; pos: number; page: Metadata; mustKeep: RegExp[] }> = [
  { query: 'mobile app development company in albany', pos: 1.8, page: mobile, mustKeep: [/mobile app development/i, /albany/i] },
  { query: 'custom mobile app development in albany', pos: 4.4, page: mobile, mustKeep: [/mobile app/i, /albany/i] },
  { query: 'custom software application development services', pos: 5.7, page: web, mustKeep: [/custom software/i, /development/i] },
  { query: 'custom software development company albany', pos: 2.2, page: web, mustKeep: [/custom software/i, /albany/i] },
  { query: 'ai voice agent pricing / ai receptionist', pos: 15.6, page: voice, mustKeep: [/AI Receptionist/i] },
];

function titleOf(m: Metadata): string {
  const t = m.title;
  return t && typeof t === 'object' && 'absolute' in t ? t.absolute : String(t);
}

describe('ranking guard — titles keep the words we already rank for', () => {
  it.each(RANKING)('"$query" (#$pos)', ({ page, mustKeep }) => {
    for (const re of mustKeep) expect(titleOf(page)).toMatch(re);
  });
});
