import { describe, it, expect } from 'vitest';
import { existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import { customers, homePortfolio } from '../../data/siteData';
import { portfolioShot, PortfolioShot } from './PortfolioShot';
import { CustomersSection } from '../sections/CustomersSection';
import PortfolioPage from '../../../app/portfolio/page';

const publicFile = (src: string) => path.join(__dirname, '../../../public', src);

describe('portfolioShot — every project has a real screenshot on disk', () => {
  for (const customer of customers) {
    it(`${customer.slug}: both sizes exist and stay small`, () => {
      const shot = portfolioShot(customer);
      for (const src of [shot.src, shot.srcSmall]) {
        expect(existsSync(publicFile(src)), src).toBe(true);
        // Budget: a card image must not cost more than ~100 KB on a phone.
        expect(statSync(publicFile(src)).size, src).toBeLessThan(100_000);
      }
    });
  }
});

describe('PortfolioShot', () => {
  const html = renderToStaticMarkup(<PortfolioShot customer={customers[0]} />);

  it('lazy-loads with fixed dimensions (no layout shift)', () => {
    expect(html).toContain('loading="lazy"');
    expect(html).toContain('width="1200"');
    expect(html).toContain('height="675"');
  });

  it('serves the small file to phones via srcset', () => {
    expect(html).toContain(`/images/portfolio/${customers[0].slug}-640.webp 640w`);
  });

  it('describes the screenshot by project name', () => {
    expect(html).toContain(`alt="${customers[0].name} homepage screenshot"`);
  });
});

describe('portfolio cards show the screenshots', () => {
  it('home section: one screenshot per project it shows', () => {
    const html = renderToStaticMarkup(<CustomersSection />);
    const { clients, own } = homePortfolio();
    for (const c of [...clients, ...own]) expect(html).toContain(`/images/portfolio/${c.slug}.webp`);
  });

  it('/portfolio: one screenshot per project', () => {
    const html = renderToStaticMarkup(<PortfolioPage />);
    for (const c of customers) expect(html).toContain(`/images/portfolio/${c.slug}.webp`);
  });
});
