import { describe, expect, it } from 'vitest';
import { maskPhone, parseDzPhone } from '../src/phone';

describe('parseDzPhone', () => {
  it('parses local, spaced, +213, 00213, and double-zero formats across carriers', () => {
    expect(parseDzPhone('0770 52 64 54')).toEqual({
      valid: true,
      local: '0770526454',
      whatsapp: '213770526454',
      e164: '+213770526454',
      carrier: 'Djezzy',
      masked: '2137****54',
    });

    expect(parseDzPhone('+213 0661-22-33-44')).toMatchObject({
      valid: true,
      local: '0661223344',
      whatsapp: '213661223344',
      e164: '+213661223344',
      carrier: 'Mobilis',
    });

    expect(parseDzPhone('002130550112233')).toMatchObject({
      valid: true,
      local: '0550112233',
      whatsapp: '213550112233',
      e164: '+213550112233',
      carrier: 'Ooredoo',
    });

    expect(parseDzPhone('213770526454').valid).toBe(true);
    expect(parseDzPhone('2130770526454').valid).toBe(true);
  });

  it('parses Arabic-Indic and Persian digits typed on Arabic mobile keyboards', () => {
    expect(parseDzPhone('٠٧٧٠٥٢٦٤٥٤')).toEqual({
      valid: true,
      local: '0770526454',
      whatsapp: '213770526454',
      e164: '+213770526454',
      carrier: 'Djezzy',
      masked: '2137****54',
    });

    expect(parseDzPhone('+٢١٣ ٠٦٦١ ٥٥ ٤٤ ٣٣')).toMatchObject({
      valid: true,
      local: '0661554433',
      whatsapp: '213661554433',
      carrier: 'Mobilis',
    });

    expect(parseDzPhone('۰۵۵۰۱۲۳۴۵۶')).toMatchObject({
      valid: true,
      local: '0550123456',
      carrier: 'Ooredoo',
    });
  });

  it('preserves explicit foreign numbers without prepending 213', () => {
    const fr = parseDzPhone('+33 6 12 34 56 78');
    expect(fr.valid).toBe(false);
    expect(fr.whatsapp).toBe('33612345678');
    expect(fr.e164).toBe('+33612345678');
    expect(fr.carrier).toBeNull();

    const frZero = parseDzPhone('0033612345678');
    expect(frZero.valid).toBe(false);
    expect(frZero.whatsapp).toBe('33612345678');
  });

  it('rejects empty, malformed, landline, and overlong inputs', () => {
    expect(parseDzPhone('')).toMatchObject({ valid: false, local: '' });
    expect(parseDzPhone(null)).toMatchObject({ valid: false, local: '' });
    expect(parseDzPhone('021445566').valid).toBe(false);
    expect(parseDzPhone('077012345').valid).toBe(false);
    expect(parseDzPhone('07701234567').valid).toBe(false);
  });

  it('masks numbers safely for logs', () => {
    expect(maskPhone('213770526454')).toBe('2137****54');
    expect(maskPhone('123')).toBe('***');
  });
});
