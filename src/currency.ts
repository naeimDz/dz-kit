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
  locale: 'ar-DZ' | 'fr-DZ' = 'fr-DZ'
): string {
  if (!Number.isFinite(amount)) {
    throw new RangeError('Amount must be a finite number');
  }
  const rounded = Math.round(amount);
  const safe = rounded === 0 ? 0 : rounded;
  const formatted = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(safe);
  return locale === 'ar-DZ' ? `${formatted} دج` : `${formatted} DA`;
}
