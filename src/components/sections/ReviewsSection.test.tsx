import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ReviewsSection } from './ReviewsSection';
import { googleReviews, proof } from '../../data/proof';
import HomePage from '../../../app/page';
import AboutPage from '../../../app/about/page';
import EsPage from '../../../app/es/page';

const section = renderToStaticMarkup(<ReviewsSection />);
const home = renderToStaticMarkup(<HomePage />);
const escape = (t: string) => renderToStaticMarkup(<>{t}</>);

describe('googleReviews — real, verbatim, from the public Google profile', () => {
  it('holds only the two client reviews the owner approved (2026-12-21)', () => {
    expect(googleReviews.map((r) => r.author)).toEqual(['Israel Roman', 'Emilio Yang']);
  });

  it('never shows the review from a possible relative (FTC insider-review rule)', () => {
    expect(section).not.toContain('Gabriel');
    expect(section).not.toContain('Best company ever');
  });

  it('never claims more reviews than Google has', () => {
    expect(googleReviews.length).toBeLessThanOrEqual(proof.google.reviewCount);
  });
});

describe('ReviewsSection', () => {
  it('quotes each review word for word with its author', () => {
    for (const r of googleReviews) {
      expect(section).toContain(escape(r.text));
      expect(section).toContain(r.author);
    }
  });

  it('marks the Spanish review as Spanish', () => {
    const es = googleReviews.find((r) => r.lang === 'es')!;
    expect(section).toContain(`<blockquote lang="es"`);
    expect(section).toMatch(new RegExp(`lang="es"[^>]*>[\\s\\S]*?${es.text.slice(0, 30)}`));
  });

  it('links to the Google profile so anyone can verify them', () => {
    expect(section).toContain(`href="${proof.google.href}"`);
    expect(section).toContain(`${proof.google.rating}`);
  });

  it('adds no Review/AggregateRating schema (self-serving reviews are not eligible; Google policy)', () => {
    expect(section).not.toMatch(/"@type":\s*"(Review|AggregateRating)"/);
    expect(section).not.toContain('itemprop="review"');
  });
});

describe('placement — one page carries the full reviews, so there is no duplicate block', () => {
  it('home shows them', () => {
    expect(home).toContain(escape(googleReviews[0].text));
  });

  it('/about and /es do not repeat them', () => {
    const about = renderToStaticMarkup(<AboutPage />);
    const es = renderToStaticMarkup(<EsPage />);
    for (const r of googleReviews) {
      expect(about).not.toContain(escape(r.text));
      expect(es).not.toContain(escape(r.text));
    }
  });
});
