import { describe, it, expect } from 'vitest';
import { proof, playStoreSummary } from './proof';

describe('playStoreSummary', () => {
  it('says the same figures in English and Spanish', () => {
    expect(playStoreSummary(proof.tablaJaladora, 'en')).toBe('4.58★ · 154 ratings · 17K installs on Google Play');
    expect(playStoreSummary(proof.tablaJaladora, 'es')).toBe('4.58★ · 154 calificaciones · 17K instalaciones en Google Play');
  });
});
