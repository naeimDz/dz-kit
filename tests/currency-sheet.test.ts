import { describe, expect, it } from 'vitest';
import {
  centimeToDinar,
  dinarToCentime,
  formatDzd,
  parseDzdInput,
} from '../src/currency';
import { sanitizeSpreadsheetCell } from '../src/sheet';

describe('currency and spreadsheet helpers', () => {
  it('parses localized DZD string inputs safely into finite numbers', () => {
    expect(parseDzdInput('12,50')).toBe(12.5);
    expect(parseDzdInput('1 250,50 DA')).toBe(1250.5);
    expect(parseDzdInput('30٬000 دج')).toBe(30000);
    expect(parseDzdInput('1,250.50')).toBe(1250.5);
    expect(parseDzdInput('١٢٫٥٠')).toBe(12.5);
    expect(parseDzdInput('1,000,000')).toBe(1000000);
    expect(parseDzdInput('-0')).toBe(0);
    expect(parseDzdInput('abc')).toBeNull();
    expect(parseDzdInput('')).toBeNull();
  });

  it('converts between dinars and centimes accurately without floating-point drift', () => {
    expect(dinarToCentime(30000)).toBe(3000000);
    expect(dinarToCentime(1.005)).toBe(101);
    expect(dinarToCentime(-1.005)).toBe(-101);
    expect(dinarToCentime(0.145)).toBe(15);
    expect(Object.is(dinarToCentime(-0.001), 0)).toBe(true);
    expect(dinarToCentime(1e-7)).toBe(0);
    expect(centimeToDinar(2000000)).toBe(20000);
    expect(centimeToDinar(101)).toBe(1.01);
    expect(() => dinarToCentime(Number.NaN)).toThrow(RangeError);
  });

  it('formats DZD in Arabic and French locales without negative zero', () => {
    expect(formatDzd(30000, 'ar-DZ')).toContain('دج');
    expect(formatDzd(30000, 'fr-DZ')).toContain('DA');
    expect(formatDzd(30000, 'ar-DZ', { numberingSystem: 'latn' })).toMatch(
      /30.*000 دج/
    );
    expect(formatDzd(-0.4, 'fr-DZ')).toBe('0 DA');
    expect(formatDzd(-0.4, 'ar-DZ')).toBe('0 دج');
  });

  it('neutralizes spreadsheet formula injection triggers for CSV/USER_ENTERED exports', () => {
    expect(sanitizeSpreadsheetCell('=1+1')).toBe("'=1+1");
    expect(sanitizeSpreadsheetCell('+cmd|"/C calc"!A0')).toBe("'+cmd|\"/C calc\"!A0");
    expect(sanitizeSpreadsheetCell('-2+3')).toBe("'-2+3");
    expect(sanitizeSpreadsheetCell('@SUM(A1:A2)')).toBe("'@SUM(A1:A2)");
    expect(sanitizeSpreadsheetCell('  =1+1')).toBe("'=1+1");
    expect(sanitizeSpreadsheetCell('\t=IMPORTXML()')).toBe("'=IMPORTXML()");
    expect(sanitizeSpreadsheetCell('  Karim Haddad  ')).toBe('Karim Haddad');
  });
});
