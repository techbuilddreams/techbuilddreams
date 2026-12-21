import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ServicesSection } from './ServicesSection';

describe('ServicesSection', () => {
  it('links to /services by default (home page)', () => {
    expect(renderToStaticMarkup(<ServicesSection />)).toContain('Compare all services');
  });

  it('does not link to itself when rendered on /services', () => {
    const html = renderToStaticMarkup(<ServicesSection showCompareLink={false} />);
    expect(html).not.toContain('Compare all services');
  });
});
