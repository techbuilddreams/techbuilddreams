import { describe, it, expect } from 'vitest';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { business } from '../data/business';
import { founderSchema } from './schema';

describe('founder photo — one source for the card, /es and the Person schema', () => {
  it('points at a file that actually ships in public/', () => {
    expect(business.founder.photo).toBe('/images/shender-ramos-founder.jpg');
    expect(existsSync(join(__dirname, '../../public', business.founder.photo))).toBe(true);
  });

  it('gives Google an absolute image URL for the Person', () => {
    expect(founderSchema.image).toBe(`https://techbuilddreams.com${business.founder.photo}`);
  });
});
