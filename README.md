# `@naeimdz/dz-kit`

Personal utility kit extracted from Algerian production apps and lead-gen pipelines I build and maintain.

Rather than copying the same phone, wilaya, DZD, and form-input guards across projects (and fixing the same edge cases twice), I consolidated them here with zero dependencies. Open-sourced under MIT — use it if it fits your stack, or borrow the patterns.

## Why these functions live in one package

Strict single-domain purists might notice Maps link resolution and spreadsheet escaping sitting next to Algerian phone and wilaya helpers. That's intentional: on real Algerian landing pages and ops tools, a visitor submits a phone number, a wilaya, a Google Maps pin, and an amount — and everything lands in CSV or Google Sheets. Splitting a 13-line cell escaper or a 130-line Maps helper into separate micro-packages creates maintenance overhead for no real gain.

### 1. Algerian domain helpers
- **Mobile phones (`parseDzPhone`, `maskPhone`):** Normalizes `05/06/07`, `+213`, `00213`, double-zero mistakes (`+213 0770...`), and Arabic-Indic/Persian keyboard digits (`٠٧٧٠٥٢٦٤٥٤`). Leaves explicit foreign prefixes (`+33...`, `0033...`) untouched instead of blindly prepending `213`.
- **69 wilayas + 58-hub bridge (`findWilaya`, `WILAYAS`, `WILAYAS_58`, `normalizeWilayaKey`):** Covers all 69 statutory wilayas (`01–69`) with `{ era: 58 }` fallback (`Barika` → Batna `5`) because most couriers and legacy sheets still route on `01–58`. Handles iOS curly apostrophes (`M’Sila`), missing separators (`16 الجزائر`, `١٦ الجزائر`), and common Latin/Arabic variants.
- **DZD & centimes (`parseDzdInput`, `dinarToCentime`, `centimeToDinar`, `formatDzd`):** Decimal-exponent scaling instead of float multiplication (`1.005 * 100 === 100.49999999999999` → `101`), localized string parsing (`"1 250,50 DA"`, `"30٬000 دج"`), `-0` cleanup, and optional `numberingSystem: 'latn'` when ICU builds disagree on `ar-DZ` numerals.

### 2. Companion lead-pipeline guards
- **SSRF-safe Maps coordinates (`resolveGoogleMapsCoords`, `parseRawCoords`):** Extracts coordinates directly from URLs first without hitting the network; for short links (`maps.app.goo.gl`), enforces an HTTPS-only Google Maps allowlist across every `redirect: 'manual'` hop and cancels response bodies.
- **CSV / Excel cell escaping (`sanitizeSpreadsheetCell`):** Neutralizes `=`, `+`, `-`, `@`, tab, and CR triggers before exporting untrusted form fields.

## Install

```bash
npm install @naeimdz/dz-kit
```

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

// Use ONLY for CSV/Excel exports or Google Sheets USER_ENTERED:
const safeCsv = sanitizeSpreadsheetCell('=IMPORTXML(...)');
```

## Notes from production

- **Google Sheets `RAW` vs `sanitizeSpreadsheetCell`:** If your integration uses `valueInputOption: 'RAW'`, Sheets never evaluates formulas — escaping `+213...` phone numbers will leave a literal leading `'` in the cell. Only sanitize on CSV/Excel exports or `USER_ENTERED` writes.
- **`carrier` is a hint, not a guarantee:** Inferred solely from the initial subscriber prefix (`5`/`6`/`7`). Fine for analytics or display; don't drive billing logic with it.
- **Keep raw phones out of plain logs:** Use `phone.masked` (`2137****54`) in application logs (Algeria Law 18-07 hygiene).
- **Bundle boundary:** Intentionally stops at wilayas (`~18 KB` built) rather than shipping 1,541 communes/dairas in core.
- **No landlines or TCP socket pinning:** `02x` landlines return `valid: false`; `resolveGoogleMapsCoords` enforces allowlisted `https://` hosts on manual redirects, which should still be paired with infrastructure egress controls in high-security environments.
