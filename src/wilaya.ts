import { toAsciiDigits } from './digits';

export interface Wilaya {
  code: number;
  nameAr: string;
  nameFr: string;
  /**
   * Parent wilaya code in the 58-wilaya division.
   * For wilayas 01–58, equals `code`; for 59–69, maps to the parent hub wilaya.
   */
  parentCode58: number;
}

export interface FindWilayaOptions {
  /**
   * Target administrative division era:
   * - `69` (default): returns exact matches across all 69 wilayas (01–69).
   * - `58`: resolves 59–69 inputs cleanly to their parent 58-wilaya hub for legacy/courier sheets.
   */
  era?: 58 | 69;
}

export const WILAYAS: readonly Wilaya[] = [
  { code: 1, nameAr: 'أدرار', nameFr: 'Adrar', parentCode58: 1 },
  { code: 2, nameAr: 'الشلف', nameFr: 'Chlef', parentCode58: 2 },
  { code: 3, nameAr: 'الأغواط', nameFr: 'Laghouat', parentCode58: 3 },
  { code: 4, nameAr: 'أم البواقي', nameFr: 'Oum El Bouaghi', parentCode58: 4 },
  { code: 5, nameAr: 'باتنة', nameFr: 'Batna', parentCode58: 5 },
  { code: 6, nameAr: 'بجاية', nameFr: 'Béjaïa', parentCode58: 6 },
  { code: 7, nameAr: 'بسكرة', nameFr: 'Biskra', parentCode58: 7 },
  { code: 8, nameAr: 'بشار', nameFr: 'Béchar', parentCode58: 8 },
  { code: 9, nameAr: 'البليدة', nameFr: 'Blida', parentCode58: 9 },
  { code: 10, nameAr: 'البويرة', nameFr: 'Bouira', parentCode58: 10 },
  { code: 11, nameAr: 'تمنراست', nameFr: 'Tamanrasset', parentCode58: 11 },
  { code: 12, nameAr: 'تبسة', nameFr: 'Tébessa', parentCode58: 12 },
  { code: 13, nameAr: 'تلمسان', nameFr: 'Tlemcen', parentCode58: 13 },
  { code: 14, nameAr: 'تيارت', nameFr: 'Tiaret', parentCode58: 14 },
  { code: 15, nameAr: 'تيزي وزو', nameFr: 'Tizi Ouzou', parentCode58: 15 },
  { code: 16, nameAr: 'الجزائر العاصمة', nameFr: 'Alger', parentCode58: 16 },
  { code: 17, nameAr: 'الجلفة', nameFr: 'Djelfa', parentCode58: 17 },
  { code: 18, nameAr: 'جيجل', nameFr: 'Jijel', parentCode58: 18 },
  { code: 19, nameAr: 'سطيف', nameFr: 'Sétif', parentCode58: 19 },
  { code: 20, nameAr: 'سعيدة', nameFr: 'Saïda', parentCode58: 20 },
  { code: 21, nameAr: 'سكيكدة', nameFr: 'Skikda', parentCode58: 21 },
  { code: 22, nameAr: 'سيدي بلعباس', nameFr: 'Sidi Bel Abbès', parentCode58: 22 },
  { code: 23, nameAr: 'عنابة', nameFr: 'Annaba', parentCode58: 23 },
  { code: 24, nameAr: 'قالمة', nameFr: 'Guelma', parentCode58: 24 },
  { code: 25, nameAr: 'قسنطينة', nameFr: 'Constantine', parentCode58: 25 },
  { code: 26, nameAr: 'المدية', nameFr: 'Médéa', parentCode58: 26 },
  { code: 27, nameAr: 'مستغانم', nameFr: 'Mostaganem', parentCode58: 27 },
  { code: 28, nameAr: 'المسيلة', nameFr: "M'Sila", parentCode58: 28 },
  { code: 29, nameAr: 'معسكر', nameFr: 'Mascara', parentCode58: 29 },
  { code: 30, nameAr: 'ورقلة', nameFr: 'Ouargla', parentCode58: 30 },
  { code: 31, nameAr: 'وهران', nameFr: 'Oran', parentCode58: 31 },
  { code: 32, nameAr: 'البيض', nameFr: 'El Bayadh', parentCode58: 32 },
  { code: 33, nameAr: 'إليزي', nameFr: 'Illizi', parentCode58: 33 },
  { code: 34, nameAr: 'برج بوعريريج', nameFr: 'Bordj Bou Arreridj', parentCode58: 34 },
  { code: 35, nameAr: 'بومرداس', nameFr: 'Boumerdès', parentCode58: 35 },
  { code: 36, nameAr: 'الطارف', nameFr: 'El Tarf', parentCode58: 36 },
  { code: 37, nameAr: 'تندوف', nameFr: 'Tindouf', parentCode58: 37 },
  { code: 38, nameAr: 'تيسمسيلت', nameFr: 'Tissemsilt', parentCode58: 38 },
  { code: 39, nameAr: 'الوادي', nameFr: 'El Oued', parentCode58: 39 },
  { code: 40, nameAr: 'خنشلة', nameFr: 'Khenchela', parentCode58: 40 },
  { code: 41, nameAr: 'سوق أهراس', nameFr: 'Souk Ahras', parentCode58: 41 },
  { code: 42, nameAr: 'تيبازة', nameFr: 'Tipaza', parentCode58: 42 },
  { code: 43, nameAr: 'ميلة', nameFr: 'Mila', parentCode58: 43 },
  { code: 44, nameAr: 'عين الدفلى', nameFr: 'Aïn Defla', parentCode58: 44 },
  { code: 45, nameAr: 'النعامة', nameFr: 'Naâma', parentCode58: 45 },
  { code: 46, nameAr: 'عين تموشنت', nameFr: 'Aïn Témouchent', parentCode58: 46 },
  { code: 47, nameAr: 'غرداية', nameFr: 'Ghardaïa', parentCode58: 47 },
  { code: 48, nameAr: 'غليزان', nameFr: 'Relizane', parentCode58: 48 },
  { code: 49, nameAr: 'تيميمون', nameFr: 'Timimoun', parentCode58: 49 },
  { code: 50, nameAr: 'برج باجي مختار', nameFr: 'Bordj Badji Mokhtar', parentCode58: 50 },
  { code: 51, nameAr: 'أولاد جلال', nameFr: 'Ouled Djellal', parentCode58: 51 },
  { code: 52, nameAr: 'بني عباس', nameFr: 'Béni Abbès', parentCode58: 52 },
  { code: 53, nameAr: 'إن صالح', nameFr: 'In Salah', parentCode58: 53 },
  { code: 54, nameAr: 'إن قزام', nameFr: 'In Guezzam', parentCode58: 54 },
  { code: 55, nameAr: 'تقرت', nameFr: 'Touggourt', parentCode58: 55 },
  { code: 56, nameAr: 'جانت', nameFr: 'Djanet', parentCode58: 56 },
  { code: 57, nameAr: 'المغير', nameFr: "El M'Ghair", parentCode58: 57 },
  { code: 58, nameAr: 'المنيعة', nameFr: 'El Meniaa', parentCode58: 58 },
  { code: 59, nameAr: 'أفلو', nameFr: 'Aflou', parentCode58: 3 },
  { code: 60, nameAr: 'بريكة', nameFr: 'Barika', parentCode58: 5 },
  { code: 61, nameAr: 'القنطرة', nameFr: 'El Kantara', parentCode58: 7 },
  { code: 62, nameAr: 'بئر العاتر', nameFr: 'Bir El Ater', parentCode58: 12 },
  { code: 63, nameAr: 'العريشة', nameFr: 'El Aricha', parentCode58: 13 },
  { code: 64, nameAr: 'قصر الشلالة', nameFr: 'Ksar Chellala', parentCode58: 14 },
  { code: 65, nameAr: 'عين وسارة', nameFr: 'Aïn Ouessara', parentCode58: 17 },
  { code: 66, nameAr: 'مسعد', nameFr: 'Messaad', parentCode58: 17 },
  { code: 67, nameAr: 'قصر البخاري', nameFr: 'Ksar El Boukhari', parentCode58: 26 },
  { code: 68, nameAr: 'بوسعادة', nameFr: 'Bou Saâda', parentCode58: 28 },
  { code: 69, nameAr: 'الأبيض سيدي الشيخ', nameFr: 'El Abiodh Sidi Cheikh', parentCode58: 32 },
] as const;

export const WILAYAS_58: readonly Wilaya[] = WILAYAS.slice(0, 58);

const LATIN_ALIAS_TO_CODE: Record<string, number> = {
  algiers: 16,
  alger: 16,
  tamanghasset: 11,
  boumerdes: 35,
  elmenia: 58,
  elmeniaa: 58,
  elmghair: 57,
  elmeghaier: 57,
  inzzam: 54,
  ainoussera: 65,
  ainoussara: 65,
  ainouessara: 65,
  messad: 66,
  boussaada: 68,
  bousaada: 68,
  elabiodsidicheikh: 69,
  elabiodhsidicheikh: 69,
};

const ARABIC_ALIAS_TO_CODE: Record<string, number> = {
  الجزائر: 16,
  'بير العاتر': 62,
  'عين وسارة': 65,
  'عين وساره': 65,
  'الابيض سيدي الشيخ': 69,
};

function normalizeLatinKey(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/['’‘ʼ`\-–—_.,]/g, '')
    .replace(/\s+/g, '')
    .toLowerCase()
    .trim();
}

function normalizeArabicText(input: string): string {
  return input
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[-–—_.,]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function applyEra(wilaya: Wilaya | undefined, era: 58 | 69 = 69): Wilaya | undefined {
  if (!wilaya) return undefined;
  if (era === 58 && wilaya.parentCode58 !== wilaya.code) {
    return WILAYAS.find((w) => w.code === wilaya.parentCode58);
  }
  return wilaya;
}

export function getWilayaByCode(
  code: number,
  options: FindWilayaOptions = {}
): Wilaya | undefined {
  const match = WILAYAS.find((w) => w.code === code);
  return applyEra(match, options.era);
}

/**
 * Resolves Algerian wilayas across all 69 statutory divisions (01–69), Arabic-Indic
 * or ASCII digits, codes with or without separators ("16 - الجزائر", "١٦ الجزائر", "60"),
 * French/English variants ("Algiers", "Tizi-Ouzou", "M’Sila", "Barika"), and Arabic names.
 *
 * Pass `{ era: 58 }` when mapping 59–69 entries to their parent 58-wilaya logistics hub.
 */
export function findWilaya(
  input: unknown,
  options: FindWilayaOptions = {}
): Wilaya | undefined {
  const era = options.era ?? 69;
  const raw = toAsciiDigits(String(input ?? '')).trim();
  if (!raw) return undefined;

  const codeMatch = raw.match(/^\s*0*(\d{1,2})(?:\s*[-–:.]\s*|\s+|$)/);
  if (codeMatch?.[1]) {
    const code = Number(codeMatch[1]);
    const match = getWilayaByCode(code, { era });
    if (match) return match;
  }

  const cleaned = raw.replace(/^\s*\d+\s*(?:[-–:.]\s*|\s+)/, '').trim();
  const latinCompact = normalizeLatinKey(cleaned);
  const arabicTarget = normalizeArabicText(cleaned);

  const latinCode = LATIN_ALIAS_TO_CODE[latinCompact];
  if (latinCode !== undefined) {
    return getWilayaByCode(latinCode, { era });
  }

  const arabicCode = ARABIC_ALIAS_TO_CODE[arabicTarget];
  if (arabicCode !== undefined) {
    return getWilayaByCode(arabicCode, { era });
  }

  const found = WILAYAS.find((w) => {
    const frCompact = normalizeLatinKey(w.nameFr);
    const ar = normalizeArabicText(w.nameAr);
    return frCompact === latinCompact || ar === arabicTarget;
  });

  return applyEra(found, era);
}

export function normalizeWilayaKey(
  input: unknown,
  options: FindWilayaOptions = {}
): string {
  const found = findWilaya(input, options);
  if (found) return String(found.code);
  const raw = toAsciiDigits(String(input ?? '')).trim();
  const idMatch = raw.match(/^\s*0*(\d+)/);
  if (idMatch?.[1]) return idMatch[1];
  return raw.replace(/^\s*\d+\s*[-–:.]?\s*/, '').trim();
}
