import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { ValueGrid } from './ValueGrid';
import { values } from '../../data/siteData';

describe('ValueGrid', () => {
  const html = renderToStaticMarkup(<ValueGrid />);

  it('draws a line icon per value, never the raw icon key', () => {
    expect(html.match(/<svg/g)?.length).toBe(values.length);
    for (const v of values) expect(html).not.toContain(`>${v.icon}<`);
  });
});
