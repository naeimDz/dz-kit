import { toAsciiDigits } from './digits';

export interface FormatDzdOptions {
  /**
   * Pin `'latn'` for consistent Western digits (`30 000 دج`) across differing ICU/Node builds,
   * or omit to use the runtime locale's default numbering system.
   */
  numberingSystem?: 'latn' | 'arab';
}

function shiftDecimal(value: number, decimals: number): number {
  const str = value.toString();
  if (str.includes('e') || str.includes('E')) {
    const [coeff, expStr] = str.toLowerCase().split('e');
    const shiftedExp = Number(expStr) + decimals;
    return Number(`${coeff}e${shiftedExp}`);
  }
  return Number(`${str}e${decimals}`);
}

/**
 * Parses numeric or localized string inputs ("12,50", "1 250,50 DA", "30٬000 دج",
 * "1,250.50") into a finite DZD number, or returns `null` when invalid.
 */
export function parseDzdInput(input: unknown): number | null {
  if (typeof input === 'number') {
    if (!Number.isFinite(input)) return null;
    return input === 0 ? 0 : input;
  }

  let s = toAsciiDigits(String(input ?? ''))
    .trim()
    .replace(/\s*(?:DA|DZD|د\.?ج)\s*$/i, '')
    .replace(/\u066C/g, '')
    .replace(/\u066B/g, '.')
    .replace(/[\s\u00A0\u202F_]/g, '')
    .trim();

  if (!s) return null;

  const hasComma = s.includes(',');
  const hasDot = s.includes('.');

  if (hasComma && hasDot) {
    if (s.lastIndexOf(',') > s.lastIndexOf('.')) {
      s = s.replace(/\./g, '').replace(',', '.');
    } else {
      s = s.replace(/,/g, '');
    }
  } else if (hasComma) {
    const commaCount = (s.match(/,/g) ?? []).length;
    if (commaCount > 1 || /^-?[1-9]\d{0,2},\d{3}$/.test(s)) {
      s = s.replace(/,/g, '');
    } else {
      s = s.replace(',', '.');
    }
  }

  if (!/^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/.test(s)) {
    return null;
  }

  const num = Number(s);
  if (!Number.isFinite(num)) return null;
  return num === 0 ? 0 : num;
}

/**
 * Converts Algerian dinars (DZD) to centimes (1 DZD = 100 centimes) using
 * exact decimal-exponent scaling to avoid IEEE-754 rounding drift (e.g. 1.005 -> 101).
 */
export function dinarToCentime(dinars: number): number {
  if (!Number.isFinite(dinars)) {
    throw new RangeError('Amount must be a finite number');
  }
  const sign = dinars < 0 ? -1 : 1;
  const rounded = Math.round(shiftDecimal(Math.abs(dinars), 2));
  return rounded === 0 ? 0 : sign * rounded;
}

/**
 * Converts centimes to Algerian dinars (DZD).
 */
export function centimeToDinar(centimes: number): number {
  if (!Number.isFinite(centimes)) {
    throw new RangeError('Amount must be a finite number');
  }
  const result = shiftDecimal(centimes, -2);
  return result === 0 ? 0 : result;
}

export function formatDzd(
  amount: number,
  locale: 'ar-DZ' | 'fr-DZ' = 'fr-DZ',
  options: FormatDzdOptions = {}
): string {
  if (!Number.isFinite(amount)) {
    throw new RangeError('Amount must be a finite number');
  }
  const rounded = Math.round(amount);
  const safe = rounded === 0 ? 0 : rounded;
  const intlOptions: Intl.NumberFormatOptions & { numberingSystem?: string } = {
    maximumFractionDigits: 0,
  };
  if (options.numberingSystem) {
    intlOptions.numberingSystem = options.numberingSystem;
  }
  const formatted = new Intl.NumberFormat(locale, intlOptions).format(safe);
  return locale === 'ar-DZ' ? `${formatted} دج` : `${formatted} DA`;
}
