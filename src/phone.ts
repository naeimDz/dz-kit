import { toAsciiDigits } from './digits';

export type DzCarrier = 'Mobilis' | 'Djezzy' | 'Ooredoo';

export interface ParsedDzPhone {
  /** True only when the number is a valid Algerian mobile number (05/06/07). */
  valid: boolean;
  /** Local 10-digit format (e.g. "0770526454"), or empty string if not a valid DZ mobile. */
  local: string;
  /** International digits without "+" (e.g. "213770526454" or preserved foreign code). */
  whatsapp: string;
  /** E.164 format (e.g. "+213770526454" or preserved foreign code). */
  e164: string;
  /**
   * Best-effort mobile carrier heuristic from initial prefix (5=Ooredoo, 6=Mobilis, 7=Djezzy).
   * Display hint only; do not rely on it for billing or regulatory routing.
   */
  carrier: DzCarrier | null;
  /** Masked representation safe for logs (e.g. "2137****54"). */
  masked: string;
}

const CARRIER_BY_PREFIX: Record<string, DzCarrier> = {
  '5': 'Ooredoo',
  '6': 'Mobilis',
  '7': 'Djezzy',
};

export function maskPhone(phone: string): string {
  const digits = toAsciiDigits(phone).replace(/\D/g, '');
  if (digits.length < 6) return '***';
  return `${digits.slice(0, 4)}****${digits.slice(-2)}`;
}

/**
 * Parses and normalizes Algerian mobile numbers (05/06/07) across ASCII and Arabic-Indic
 * numerals, local, +213, 00213, and common double-zero inputs (+213 0770...).
 *
 * Explicitly avoids corrupting foreign international numbers (+33..., 0033...) by never
 * prepending 213 when an explicit non-DZ international prefix is present.
 */
export function parseDzPhone(raw: unknown): ParsedDzPhone {
  const trimmed = toAsciiDigits(String(raw ?? '')).trim();
  if (!trimmed) {
    return { valid: false, local: '', whatsapp: '', e164: '', carrier: null, masked: '***' };
  }

  let remainder = '';

  if (trimmed.startsWith('+')) {
    const digits = trimmed.slice(1).replace(/\D/g, '');
    if (!digits.startsWith('213')) {
      const validIntl = digits.length >= 8 && digits.length <= 15;
      return {
        valid: false,
        local: '',
        whatsapp: validIntl ? digits : '',
        e164: validIntl ? `+${digits}` : '',
        carrier: null,
        masked: maskPhone(digits),
      };
    }
    remainder = digits.slice(3);
  } else if (trimmed.startsWith('00')) {
    const digits = trimmed.slice(2).replace(/\D/g, '');
    if (!digits.startsWith('213')) {
      const validIntl = digits.length >= 8 && digits.length <= 15;
      return {
        valid: false,
        local: '',
        whatsapp: validIntl ? digits : '',
        e164: validIntl ? `+${digits}` : '',
        carrier: null,
        masked: maskPhone(digits),
      };
    }
    remainder = digits.slice(3);
  } else {
    const digits = trimmed.replace(/\D/g, '');
    if (digits.startsWith('213') && (digits.length === 12 || digits.length === 13)) {
      remainder = digits.slice(3);
    } else {
      remainder = digits;
    }
  }

  const national = remainder.startsWith('0') ? remainder.slice(1) : remainder;

  if (!/^[567]\d{8}$/.test(national)) {
    const fallbackDigits = trimmed.replace(/\D/g, '');
    return {
      valid: false,
      local: '',
      whatsapp: '',
      e164: '',
      carrier: null,
      masked: maskPhone(fallbackDigits),
    };
  }

  const whatsapp = `213${national}`;
  return {
    valid: true,
    local: `0${national}`,
    whatsapp,
    e164: `+${whatsapp}`,
    carrier: CARRIER_BY_PREFIX[national[0] ?? ''] ?? null,
    masked: maskPhone(whatsapp),
  };
}
