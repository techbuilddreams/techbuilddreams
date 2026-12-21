import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { AiRescueTeaser } from './AiRescueTeaser';
import { Footer } from '../layout/Footer';

describe('AiRescueTeaser (home)', () => {
  const html = renderToStaticMarkup(<AiRescueTeaser />);

  it('asks the question the builder is already asking', () => {
    expect(html).toContain('Built it with AI and it stopped working?');
  });

  it('links to the rescue page', () => {
    expect(html).toContain('href="/ai-app-rescue"');
  });
});

describe('Footer', () => {
  it('links to the rescue page', () => {
    expect(renderToStaticMarkup(<Footer />)).toContain('href="/ai-app-rescue"');
  });
});
