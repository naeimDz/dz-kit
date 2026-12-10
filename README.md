# `@naeimdz/dz-kit`

Zero-dependency TypeScript toolkit for Algerian production systems: mobile phone normalization, 58-wilaya resolution, SSRF-hardened Google Maps coordinate extraction, DZD/centime helpers, and CSV/spreadsheet formula neutralization.

## Install
```bash
npm install @naeimdz/dz-kit
```

## Quick Start (30 Seconds)
```ts
import {
  parseDzPhone,
  findWilaya,
  resolveGoogleMapsCoords,
  sanitizeSpreadsheetCell,
  formatDzd,
} from '@naeimdz/dz-kit';

const phone = parseDzPhone('٠٧٧٠٥٢٦٤٥٤');
// { valid: true, local: '0770526454', whatsapp: '213770526454', e164: '+213770526454', carrier: 'Djezzy', masked: '2137****54' }

const wilaya = findWilaya("M’Sila");
// { code: 28, nameAr: 'المسيلة', nameFr: "M'Sila" }

const coords = await resolveGoogleMapsCoords('https://maps.app.goo.gl/...');
// { lat: 36.7613609, lng: 2.9907876 } | null

// For CSV / Excel exports or Google Sheets USER_ENTERED writes only (NOT RAW mode):
const safeCsvCell = sanitizeSpreadsheetCell('=IMPORTXML(...)');
// "'=IMPORTXML(...)"

formatDzd(30000, 'ar-DZ'); // "30٬000 دج"
```

## Design Decisions & Trade-offs
1. **Arabic-Indic Digits & Explicit Foreign Prefix Protection (`parseDzPhone`, `findWilaya`):**
   - Users typing on Arabic mobile keyboards frequently enter Arabic-Indic numerals (`٠٧٧٠...` / `١٦ - الجزائر`). Both phone and wilaya parsers normalize Arabic-Indic and Persian digits to ASCII before parsing.
   - Naive Algerian normalizers prepend `213` to any number with `length >= 9` not starting with `213`, silently corrupting diaspora numbers (`+33...`, `0033...`). `parseDzPhone` fixes local (`05/06/07`), `+213`, `00213`, and double-zero inputs (`+213 0770...`) while preserving explicit foreign international prefixes as `valid: false` (non-DZ) with their original international digits intact.
2. **iOS Punctuation, Hyphenated & English Wilaya Variants (`findWilaya`):**
   - Handles curly apostrophes (`M’Sila`), omitted apostrophes (`Msila`), hyphenated spellings (`Tizi-Ouzou`, `El-Oued`), English exonyms (`Algiers`), and numeric prefixes without dashes (`16 الجزائر` or `١٦ الجزائر`).
3. **Exact Decimal Scaling & Signed-Zero Guard (`currency`):**
   - `dinarToCentime` shifts decimal exponents via string parsing rather than floating-point multiplication (`1.005 * 100 === 100.49999999999999`), avoiding off-by-one centime errors (`dinarToCentime(1.005) === 101`). `formatDzd(-0.4)` normalizes `-0` to `0`.
4. **Spreadsheet Sanitization vs. Google Sheets `RAW` Mode (`sanitizeSpreadsheetCell`):**
   - Google Sheets `valueInputOption: 'RAW'` never parses formulas — applying `sanitizeSpreadsheetCell` to `RAW` writes (especially `+213...` phone fields) inserts a visible literal `'` into the spreadsheet. Use `sanitizeSpreadsheetCell` strictly for **CSV/Excel exports** or **`USER_ENTERED`** writes, and never on phone columns when writing `RAW`.
5. **Manual-Redirect SSRF Defense (`resolveGoogleMapsCoords`):**
   - Following redirects automatically (`fetch(url)`) lets an attacker pass a URL that `302`-redirects to `http://127.0.0.1` or `169.254.169.254` before the final host is inspected. `resolveGoogleMapsCoords` parses raw coordinates first, enforces an HTTPS-only Google Maps allowlist prior to any network call, uses `redirect: 'manual'`, cancels response bodies immediately, and re-validates every hop.

## Non-Goals
- Does **not** validate Algerian fixed landlines (`02x`), toll-free numbers, or international mobile validity beyond format preservation.
- Ships the canonical 58-wilaya dataset (`01–58`); newer administrative subdivisions should be mapped or extended at the application routing layer if required.
- Does **not** perform DNS-rebinding pinning on custom TCP sockets (`redirect: 'manual'` restricts requests solely to official Google Maps HTTPS hosts).
