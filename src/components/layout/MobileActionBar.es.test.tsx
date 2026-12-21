import { describe, it, expect, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';

vi.mock('next/navigation', () => ({ usePathname: () => '/es' }));
const { MobileActionBar } = await import('./MobileActionBar');

// Rompedor S2: Spanish labels were only tested in the pure helper.
describe('MobileActionBar on /es', () => {
  it('renders Spanish labels', () => {
    const html = renderToStaticMarkup(<MobileActionBar />);
    expect(html).toContain('Llamar');
    expect(html).toContain('Agenda una llamada gratis');
    expect(html).not.toContain('>Call<');
    expect(html).not.toContain('href="/contact"');
  });
});
