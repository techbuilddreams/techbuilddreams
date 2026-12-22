import { describe, it, expect } from 'vitest';
import { proof, playStoreSummary } from './proof';

describe('playStoreSummary', () => {
  it('says the same figures in English and Spanish', () => {
    expect(playStoreSummary(proof.tablaJaladora, 'en')).toBe('4.4★ · 157 reviews · 10K+ downloads on Google Play');
    expect(playStoreSummary(proof.tablaJaladora, 'es')).toBe('4.4★ · 157 reseñas · 10K+ descargas en Google Play');
  });
});
