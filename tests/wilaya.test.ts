import { describe, expect, it } from 'vitest';
import {
  WILAYAS,
  findWilaya,
  getWilayaByCode,
  normalizeWilayaKey,
} from '../src/wilaya';

describe('wilaya helpers', () => {
  it('contains all 58 statutory wilayas numbered 1..58', () => {
    expect(WILAYAS).toHaveLength(58);
    expect(WILAYAS[0]).toEqual({ code: 1, nameAr: 'أدرار', nameFr: 'Adrar' });
    expect(WILAYAS[57]).toEqual({ code: 58, nameAr: 'المنيعة', nameFr: 'El Meniaa' });
  });

  it('resolves codes, Arabic names, French names, and numbered labels', () => {
    expect(findWilaya('16- الجزائر العاصمة')?.code).toBe(16);
    expect(findWilaya('16 الجزائر')?.code).toBe(16);
    expect(findWilaya('١٦ - الجزائر')?.code).toBe(16);
    expect(findWilaya('١٦ الجزائر')?.code).toBe(16);
    expect(findWilaya('06')?.nameFr).toBe('Béjaïa');
    expect(findWilaya('Bejaia')?.code).toBe(6);
    expect(findWilaya('Algiers')?.code).toBe(16);
    expect(findWilaya("M’Sila")?.code).toBe(28);
    expect(findWilaya('Msila')?.code).toBe(28);
    expect(findWilaya('Tizi-Ouzou')?.code).toBe(15);
    expect(findWilaya('El-Oued')?.code).toBe(39);
    expect(findWilaya('الجزائر')?.code).toBe(16);
    expect(findWilaya('قسنطينة')?.code).toBe(25);
    expect(getWilayaByCode(43)?.nameFr).toBe('Mila');
  });

  it('normalizes routing keys cleanly and preserves unknown branch strings', () => {
    expect(normalizeWilayaKey('16- الجزائر العاصمة')).toBe('16');
    expect(normalizeWilayaKey('١٦ - الجزائر')).toBe('16');
    expect(normalizeWilayaKey('Algiers')).toBe('16');
    expect(normalizeWilayaKey('Tizi-Ouzou')).toBe('15');
    expect(normalizeWilayaKey('الفرع الوطني')).toBe('الفرع الوطني');
  });
});
