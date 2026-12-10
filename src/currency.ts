/**
 * Converts Algerian dinars (DZD) to centimes (1 DZD = 100 centimes).
 */
export function dinarToCentime(dinars: number): number {
  if (!Number.isFinite(dinars)) {
    throw new RangeError('Amount must be a finite number');
  }
  return Math.round(dinars * 100);
}

/**
 * Converts centimes to Algerian dinars (DZD).
 */
export function centimeToDinar(centimes: number): number {
  if (!Number.isFinite(centimes)) {
    throw new RangeError('Amount must be a finite number');
  }
  return centimes / 100;
}

export function formatDzd(
  amount: number,
  locale: 'ar-DZ' | 'fr-DZ' = 'fr-DZ'
): string {
  if (!Number.isFinite(amount)) {
    throw new RangeError('Amount must be a finite number');
  }
  const formatted = new Intl.NumberFormat(locale, {
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
  return locale === 'ar-DZ' ? `${formatted} دج` : `${formatted} DA`;
}
