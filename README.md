# `@naeimdz/dz-kit`

Personal TypeScript toolkit extracted from Algerian production apps and lead-gen pipelines. Zero runtime dependencies.

## Install

```bash
npm install @naeimdz/dz-kit
```

## Included Modules

### Algerian Domain
- **Phones (`parseDzPhone`, `maskPhone`):** Normalizes `05/06/07`, `+213`, `00213`, double-zero inputs (`+213 0770...`), and Arabic-Indic/Persian digits (`٠٧٧٠٥٢٦٤٥٤`). Keeps explicit non-DZ prefixes (`+33...`, `0033...`) untouched (`valid: false`).
- **Wilayas 69 + 58-hub bridge (`findWilaya`, `getWilayaByCode`, `normalizeWilayaKey`, `WILAYAS`, `WILAYAS_58`):** Covers all 69 wilayas (`01–69`) with `{ era: 58 }` mapping (`Barika` → Batna `5`) for legacy sheets and couriers. Handles curly apostrophes (`M’Sila`), missing separators (`16 الجزائر`, `١٦ الجزائر`), and common Latin/Arabic variants.
- **DZD & centimes (`parseDzdInput`, `dinarToCentime`, `centimeToDinar`, `formatDzd`):** Decimal-exponent scaling (`dinarToCentime(1.005) === 101`), localized string parsing (`"1 250,50 DA"`, `"30٬000 دج"`), `-0` normalization, and optional `numberingSystem: 'latn'` for `formatDzd`.

### Lead-Pipeline Helpers
- **Google Maps coordinates (`resolveGoogleMapsCoords`, `parseRawCoords`, `parseCoordsFromMapsUrl`):** Extracts coordinates directly from URLs when embedded; resolves short links (`maps.app.goo.gl`) with `redirect: 'manual'`, hop-by-hop HTTPS allowlisting, and discarded response bodies.
- **Spreadsheet escaping (`sanitizeSpreadsheetCell`):** Prefixes `=`, `+`, `-`, `@`, tab, and CR triggers with `'` for CSV/Excel exports and Google Sheets `USER_ENTERED` writes.

## Usage

```ts
import {
  parseDzPhone,
  findWilaya,
  parseDzdInput,
  dinarToCentime,
  formatDzd,
  resolveGoogleMapsCoords,
  sanitizeSpreadsheetCell,
} from '@naeimdz/dz-kit';

parseDzPhone('٠٧٧٠٥٢٦٤٥٤');
// { valid: true, local: '0770526454', whatsapp: '213770526454', e164: '+213770526454', carrier: 'Djezzy', masked: '2137****54' }

findWilaya('Barika');
// { code: 60, nameAr: 'بريكة', nameFr: 'Barika', parentCode58: 5 }

findWilaya('Barika', { era: 58 });
// { code: 5, nameAr: 'باتنة', nameFr: 'Batna', parentCode58: 5 }

const amount = parseDzdInput('1 250,50 DA'); // 1250.5
dinarToCentime(amount!); // 125050
formatDzd(30000, 'ar-DZ', { numberingSystem: 'latn' });

const coords = await resolveGoogleMapsCoords('https://maps.app.goo.gl/...');
// { lat: 36.7613609, lng: 2.9907876 } | null

// CSV/Excel or Google Sheets USER_ENTERED only:
const safeCsv = sanitizeSpreadsheetCell('=IMPORTXML(...)');
```

## Notes & Scope

- **Google Sheets `RAW` mode:** Do not pass `+213...` phone cells or `RAW` writes through `sanitizeSpreadsheetCell`; `valueInputOption: 'RAW'` never evaluates formulas and will store a literal `'`.
- **Carrier field:** `carrier` is inferred from the initial mobile prefix (`5`/`6`/`7`) as a display hint only.
- **Logging:** Log `phone.masked` (`2137****54`) rather than raw phone numbers.
- **Scope limits:** Mobile numbers only (`02x` landlines return `valid: false`), wilayas only (no communes/dairas), and `resolveGoogleMapsCoords` relies on host allowlisting without custom DNS-rebinding socket pinning.
