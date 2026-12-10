export interface Wilaya {
  code: number;
  nameAr: string;
  nameFr: string;
}

export const WILAYAS: readonly Wilaya[] = [
  { code: 1, nameAr: 'أدرار', nameFr: 'Adrar' },
  { code: 2, nameAr: 'الشلف', nameFr: 'Chlef' },
  { code: 3, nameAr: 'الأغواط', nameFr: 'Laghouat' },
  { code: 4, nameAr: 'أم البواقي', nameFr: 'Oum El Bouaghi' },
  { code: 5, nameAr: 'باتنة', nameFr: 'Batna' },
  { code: 6, nameAr: 'بجاية', nameFr: 'Béjaïa' },
  { code: 7, nameAr: 'بسكرة', nameFr: 'Biskra' },
  { code: 8, nameAr: 'بشار', nameFr: 'Béchar' },
  { code: 9, nameAr: 'البليدة', nameFr: 'Blida' },
  { code: 10, nameAr: 'البويرة', nameFr: 'Bouira' },
  { code: 11, nameAr: 'تمنراست', nameFr: 'Tamanrasset' },
  { code: 12, nameAr: 'تبسة', nameFr: 'Tébessa' },
  { code: 13, nameAr: 'تلمسان', nameFr: 'Tlemcen' },
  { code: 14, nameAr: 'تيارت', nameFr: 'Tiaret' },
  { code: 15, nameAr: 'تيزي وزو', nameFr: 'Tizi Ouzou' },
  { code: 16, nameAr: 'الجزائر العاصمة', nameFr: 'Alger' },
  { code: 17, nameAr: 'الجلفة', nameFr: 'Djelfa' },
  { code: 18, nameAr: 'جيجل', nameFr: 'Jijel' },
  { code: 19, nameAr: 'سطيف', nameFr: 'Sétif' },
  { code: 20, nameAr: 'سعيدة', nameFr: 'Saïda' },
  { code: 21, nameAr: 'سكيكدة', nameFr: 'Skikda' },
  { code: 22, nameAr: 'سيدي بلعباس', nameFr: 'Sidi Bel Abbès' },
  { code: 23, nameAr: 'عنابة', nameFr: 'Annaba' },
  { code: 24, nameAr: 'قالمة', nameFr: 'Guelma' },
  { code: 25, nameAr: 'قسنطينة', nameFr: 'Constantine' },
  { code: 26, nameAr: 'المدية', nameFr: 'Médéa' },
  { code: 27, nameAr: 'مستغانم', nameFr: 'Mostaganem' },
  { code: 28, nameAr: 'المسيلة', nameFr: "M'Sila" },
  { code: 29, nameAr: 'معسكر', nameFr: 'Mascara' },
  { code: 30, nameAr: 'ورقلة', nameFr: 'Ouargla' },
  { code: 31, nameAr: 'وهران', nameFr: 'Oran' },
  { code: 32, nameAr: 'البيض', nameFr: 'El Bayadh' },
  { code: 33, nameAr: 'إليزي', nameFr: 'Illizi' },
  { code: 34, nameAr: 'برج بوعريريج', nameFr: 'Bordj Bou Arreridj' },
  { code: 35, nameAr: 'بومرداس', nameFr: 'Boumerdès' },
  { code: 36, nameAr: 'الطارف', nameFr: 'El Tarf' },
  { code: 37, nameAr: 'تندوف', nameFr: 'Tindouf' },
  { code: 38, nameAr: 'تيسمسيلت', nameFr: 'Tissemsilt' },
  { code: 39, nameAr: 'الوادي', nameFr: 'El Oued' },
  { code: 40, nameAr: 'خنشلة', nameFr: 'Khenchela' },
  { code: 41, nameAr: 'سوق أهراس', nameFr: 'Souk Ahras' },
  { code: 42, nameAr: 'تيبازة', nameFr: 'Tipaza' },
  { code: 43, nameAr: 'ميلة', nameFr: 'Mila' },
  { code: 44, nameAr: 'عين الدفلى', nameFr: 'Aïn Defla' },
  { code: 45, nameAr: 'النعامة', nameFr: 'Naâma' },
  { code: 46, nameAr: 'عين تموشنت', nameFr: 'Aïn Témouchent' },
  { code: 47, nameAr: 'غرداية', nameFr: 'Ghardaïa' },
  { code: 48, nameAr: 'غليزان', nameFr: 'Relizane' },
  { code: 49, nameAr: 'تيميمون', nameFr: 'Timimoun' },
  { code: 50, nameAr: 'برج باجي مختار', nameFr: 'Bordj Badji Mokhtar' },
  { code: 51, nameAr: 'أولاد جلال', nameFr: 'Ouled Djellal' },
  { code: 52, nameAr: 'بني عباس', nameFr: 'Béni Abbès' },
  { code: 53, nameAr: 'إن صالح', nameFr: 'In Salah' },
  { code: 54, nameAr: 'إن قزام', nameFr: 'In Guezzam' },
  { code: 55, nameAr: 'تقرت', nameFr: 'Touggourt' },
  { code: 56, nameAr: 'جانت', nameFr: 'Djanet' },
  { code: 57, nameAr: 'المغير', nameFr: "El M'Ghair" },
  { code: 58, nameAr: 'المنيعة', nameFr: 'El Meniaa' },
] as const;

function stripLatinDiacritics(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function normalizeArabicText(input: string): string {
  return input
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim();
}

export function getWilayaByCode(code: number): Wilaya | undefined {
  return WILAYAS.find((w) => w.code === code);
}

/**
 * Resolves inputs like "16 - الجزائر العاصمة", "16", "Alger", "الجزائر", or "Bejaia"
 * to a canonical Wilaya record.
 */
export function findWilaya(input: unknown): Wilaya | undefined {
  const raw = String(input ?? '').trim();
  if (!raw) return undefined;

  const codeMatch = raw.match(/^\s*0*(\d{1,2})(?:\s*[-–:.]|\s*$)/);
  if (codeMatch) {
    const code = Number(codeMatch[1]);
    const match = getWilayaByCode(code);
    if (match) return match;
  }

  const cleaned = raw.replace(/^\s*\d+\s*[-–:.]\s*/, '').trim();
  const latinTarget = stripLatinDiacritics(cleaned);
  const arabicTarget = normalizeArabicText(cleaned);

  return WILAYAS.find((w) => {
    const fr = stripLatinDiacritics(w.nameFr);
    const ar = normalizeArabicText(w.nameAr);
    return (
      fr === latinTarget ||
      ar === arabicTarget ||
      (w.code === 16 && arabicTarget === 'الجزائر')
    );
  });
}

export function normalizeWilayaKey(input: unknown): string {
  const found = findWilaya(input);
  if (found) return String(found.code);
  const raw = String(input ?? '').trim();
  const idMatch = raw.match(/^\s*(\d+)/);
  if (idMatch?.[1]) return idMatch[1];
  return raw.replace(/^\s*\d+\s*-\s*/, '').trim();
}
