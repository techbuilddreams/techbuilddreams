import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import AboutPage from './page';
import { business } from '@/data/business';

const html = renderToStaticMarkup(<AboutPage />);
const photoUrl = encodeURIComponent(business.founder.photo);

describe('/about — the founder is shown, not just described', () => {
  it('shows the real founder photo with English alt text', () => {
    expect(html).toContain(photoUrl);
    expect(html).toContain('alt="Shender Ramos, founder of Tech Build Dreams, at his desk"');
  });

  it('puts the photo before the H1 and preloads it (it is the first thing you see)', () => {
    expect(html.indexOf(photoUrl)).toBeLessThan(html.indexOf('<h1'));
    expect(html).toContain('fetchPriority="high"');
  });

  it('renders it larger than the hero card thumbnail', () => {
    expect(html).toContain('sizes="160px"');
  });
});
