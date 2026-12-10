import { describe, expect, it } from 'vitest';
import { centimeToDinar, dinarToCentime, formatDzd } from '../src/currency';
import { sanitizeSpreadsheetCell } from '../src/sheet';

describe('currency and spreadsheet helpers', () => {
  it('converts between dinars and centimes accurately', () => {
    expect(dinarToCentime(30000)).toBe(3000000);
    expect(centimeToDinar(2000000)).toBe(20000);
    expect(() => dinarToCentime(Number.NaN)).toThrow(RangeError);
  });

  it('formats DZD in Arabic and French locales', () => {
    expect(formatDzd(30000, 'ar-DZ')).toContain('دج');
    expect(formatDzd(30000, 'fr-DZ')).toContain('DA');
  });

  it('neutralizes spreadsheet formula injection triggers', () => {
    expect(sanitizeSpreadsheetCell('=1+1')).toBe("'=1+1");
    expect(sanitizeSpreadsheetCell('+cmd|"/C calc"!A0')).toBe("'+cmd|\"/C calc\"!A0");
    expect(sanitizeSpreadsheetCell('-2+3')).toBe("'-2+3");
    expect(sanitizeSpreadsheetCell('@SUM(A1:A2)')).toBe("'@SUM(A1:A2)");
    expect(sanitizeSpreadsheetCell('\t=IMPORTXML()')).toBe("'=IMPORTXML()");
    expect(sanitizeSpreadsheetCell('  Karim Haddad  ')).toBe('Karim Haddad');
  });
});
