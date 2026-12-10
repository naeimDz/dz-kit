import { describe, expect, it } from 'vitest';
import {
  WILAYAS,
  WILAYAS_58,
  findWilaya,
  getWilayaByCode,
  normalizeWilayaKey,
} from '../src/wilaya';

describe('wilaya helpers (69 wilayas + 58-hub bridge)', () => {
  it('contains all 69 statutory wilayas numbered 1..69 and exposes WILAYAS_58', () => {
    expect(WILAYAS).toHaveLength(69);
    expect(WILAYAS_58).toHaveLength(58);
    expect(WILAYAS[0]).toEqual({
      code: 1,
      nameAr: 'أدرار',
      nameFr: 'Adrar',
      parentCode58: 1,
    });
    expect(WILAYAS[57]).toEqual({
      code: 58,
      nameAr: 'المنيعة',
      nameFr: 'El Meniaa',
      parentCode58: 58,
    });
    expect(WILAYAS[59]).toEqual({
      code: 60,
      nameAr: 'بريكة',
      nameFr: 'Barika',
      parentCode58: 5,
    });
    expect(WILAYAS[68]).toEqual({
      code: 69,
      nameAr: 'الأبيض سيدي الشيخ',
      nameFr: 'El Abiodh Sidi Cheikh',
      parentCode58: 32,
    });
  });

  it('resolves codes, Arabic names, French/English variants, and new 59..69 wilayas', () => {
    expect(findWilaya('16- الجزائر العاصمة')?.code).toBe(16);
    expect(findWilaya('16 الجزائر')?.code).toBe(16);
    expect(findWilaya('١٦ - الجزائر')?.code).toBe(16);
    expect(findWilaya('١٦ الجزائر')?.code).toBe(16);
    expect(findWilaya('١٥')?.code).toBe(15);
    expect(findWilaya('06')?.nameFr).toBe('Béjaïa');
    expect(findWilaya('Bejaia')?.code).toBe(6);
    expect(findWilaya('Algiers')?.code).toBe(16);
    expect(findWilaya("M’Sila")?.code).toBe(28);
    expect(findWilaya('Msila')?.code).toBe(28);
    expect(findWilaya('Tizi-Ouzou')?.code).toBe(15);
    expect(findWilaya('El-Oued')?.code).toBe(39);
    expect(findWilaya('الجزائر')?.code).toBe(16);
    expect(findWilaya('قسنطينة')?.code).toBe(25);
    expect(findWilaya('Barika')?.code).toBe(60);
    expect(findWilaya('بريكة')?.parentCode58).toBe(5);
    expect(findWilaya('68 - Bou Saâda')?.code).toBe(68);
    expect(findWilaya('بئر العاتر')?.code).toBe(62);
    expect(findWilaya('Ain Oussera')?.code).toBe(65);
    expect(getWilayaByCode(43)?.nameFr).toBe('Mila');
  });

  it('supports era=58 collapsing 59..69 to parent shipping/legacy hubs', () => {
    expect(findWilaya('Barika', { era: 58 })).toMatchObject({
      code: 5,
      nameFr: 'Batna',
    });
    expect(findWilaya('68 - بوسعادة', { era: 58 })?.code).toBe(28);
    expect(findWilaya('69', { era: 58 })?.code).toBe(32);
    expect(getWilayaByCode(60, { era: 58 })?.code).toBe(5);
    expect(normalizeWilayaKey('Barika', { era: 58 })).toBe('5');
  });

  it('normalizes routing keys cleanly and preserves unknown branch strings', () => {
    expect(normalizeWilayaKey('16- الجزائر العاصمة')).toBe('16');
    expect(normalizeWilayaKey('١٦ - الجزائر')).toBe('16');
    expect(normalizeWilayaKey('Algiers')).toBe('16');
    expect(normalizeWilayaKey('Tizi-Ouzou')).toBe('15');
    expect(normalizeWilayaKey('Barika')).toBe('60');
    expect(normalizeWilayaKey('الفرع الوطني')).toBe('الفرع الوطني');
  });
});
