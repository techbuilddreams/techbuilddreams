import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ProcessSection } from './ProcessSection';

/**
 * Backlog #2 (docs/plan-confianza-home-2026-12.md): the "if we disappear" box.
 * Only what is already true — the service contract template (Anexo B, cl. 11.3,
 * response tiers). Deposit, payment schedule and cancellation are owner inputs:
 * they must NOT appear until the owner gives them.
 */
describe('ProcessSection — if we disappear', () => {
  const html = renderToStaticMarkup(<ProcessSection />);
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');

  it('asks the question the prospect is afraid to ask', () => {
    expect(html).toMatch(/<h3[^>]*>If we disappear tomorrow<\/h3>/);
  });

  it('names every account the client owns and that we only join as a collaborator', () => {
    expect(text).toMatch(/domain/i);
    expect(text).toMatch(/GitHub/);
    expect(text).toMatch(/hosting/i);
    expect(text).toMatch(/collaborator/i);
  });

  it('says where keys live and that we never ask for passwords', () => {
    expect(text).toMatch(/environment variables/i);
    expect(text).toMatch(/never in the code/i);
    expect(text).toMatch(/never ask for your passwords/i);
  });

  it('publishes the response times from the contract, scoped to the care plan', () => {
    expect(text).toContain('Critical: within 4 business hours');
    expect(text).toContain('High: within 1 business day');
    expect(text).toContain('Normal: within 2–3 business days');
    expect(text).toMatch(/care plan/i);
  });

  it('invents no money terms the owner has not given', () => {
    expect(text).not.toMatch(/deposit|refund|\d+\s*%|cancel/i);
  });
});
