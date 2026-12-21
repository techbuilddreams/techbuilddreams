import { describe, it, expect } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MobileActionBar } from './MobileActionBar';
import { COMPANY_PHONE } from '../../constants';
import { BOOKING_HREF } from '../../lib/booking';

describe('MobileActionBar', () => {
  const html = renderToStaticMarkup(<MobileActionBar />);

  it('is fixed to the bottom and hidden from md up', () => {
    expect(html).toMatch(/class="[^"]*fixed[^"]*bottom-0[^"]*md:hidden/);
  });

  it('offers Call and Book', () => {
    expect(html).toContain(`href="tel:${COMPANY_PHONE}"`);
    expect(html).toContain(`href="${BOOKING_HREF}"`);
    expect(html).toContain('Call');
    expect(html).toContain('Book a free 15-min call');
  });
});
