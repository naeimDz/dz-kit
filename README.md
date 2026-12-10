# `@naeimdz/dz-kit`

Zero-dependency TypeScript toolkit for Algerian production systems: mobile phone normalization, 69-wilaya resolution with a 58-hub bridge, SSRF-hardened Google Maps coordinate extraction, DZD/centime helpers, and CSV/spreadsheet formula neutralization.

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
  parseDzdInput,
  dinarToCentime,
  formatDzd,
} from '@naeimdz/dz-kit';

const phone = parseDzPhone('٠٧٧٠٥٢٦٤٥٤');
// { valid: true, local: '0770526454', whatsapp: '213770526454', e164: '+213770526454', carrier: 'Djezzy', masked: '2137****54' }

const wilaya = findWilaya('Barika');
// { code: 60, nameAr: 'بريكة', nameFr: 'Barika', parentCode58: 5 }

// Collapse new wilayas (59–69) to legacy 58-wilaya courier/sheet hubs:
const shippingHub = findWilaya('Barika', { era: 58 });
// { code: 5, nameAr: 'باتنة', nameFr: 'Batna', parentCode58: 5 }

const coords = await resolveGoogleMapsCoords('https://maps.app.goo.gl/...');
// { lat: 36.7613609, lng: 2.9907876 } | null

// For CSV / Excel exports or Google Sheets USER_ENTERED writes only (NOT RAW mode):
const safeCsvCell = sanitizeSpreadsheetCell('=IMPORTXML(...)');
// "'=IMPORTXML(...)"

const parsed = parseDzdInput('1 250,50 DA'); // 1250.5
dinarToCentime(parsed!); // 125050
formatDzd(30000, 'ar-DZ', { numberingSystem: 'latn' }); // "30٬000 دج" or "30 000 دج"
```

## Design Decisions & Trade-offs
1. **Arabic-Indic Digits, Foreign Prefix Safety & Carrier Heuristic (`parseDzPhone`):**
   - Users typing on Arabic mobile keyboards frequently enter Arabic-Indic numerals (`٠٧٧٠...` / `١٦ - الجزائر`). Both phone and wilaya parsers normalize Arabic-Indic and Persian digits to ASCII before parsing.
   - Naive Algerian normalizers prepend `213` to any number with `length >= 9` not starting with `213`, silently corrupting diaspora numbers (`+33...`, `0033...`). `parseDzPhone` fixes local (`05/06/07`), `+213`, `00213`, and double-zero inputs (`+213 0770...`) while preserving explicit foreign international prefixes as `valid: false` (non-DZ) with their original international digits intact.
   - `carrier` is a best-effort prefix heuristic for display/analytics only; never treat it as authoritative for billing or regulatory routing.
2. **69 Statutory Wilayas + 58-Hub Bridge (`findWilaya`):**
   - Ships all 69 statutory wilayas (`01–69`), including `59–69` (`Aflou`, `Barika`, `El Kantara`, `Bir El Ater`, `El Aricha`, `Ksar Chellala`, `Aïn Ouessara`, `Messaad`, `Ksar El Boukhari`, `Bou Saâda`, `El Abiodh Sidi Cheikh`), each annotated with `parentCode58`.
   - Pass `{ era: 58 }` when integrating with couriers or legacy sheets keyed on `01–58`.
   - Handles iOS curly apostrophes (`M’Sila`), omitted apostrophes (`Msila`), hyphenated spellings (`Tizi-Ouzou`, `El-Oued`), English exonyms (`Algiers`), and numeric prefixes without dashes (`16 الجزائر` or `١٦ الجزائر`).
3. **Exact Decimal Scaling, Localized Parsing & ICU Control (`currency`):**
   - `dinarToCentime` keeps strict `number` typing and shifts decimal exponents via string parsing rather than floating-point multiplication (`1.005 * 100 === 100.49999999999999`), avoiding off-by-one centime errors (`dinarToCentime(1.005) === 101`). Use `parseDzdInput` first when reading localized strings (`"12,50"`, `"1 250,50 DA"`, `"30٬000 دج"`).
   - `formatDzd(-0.4)` normalizes `-0` to `0`. Because `Intl.NumberFormat('ar-DZ')` output glyphs vary across Node/browser ICU builds, pass `{ numberingSystem: 'latn' }` when consistent Western digits are required.
4. **Spreadsheet Sanitization vs. Google Sheets `RAW` Mode (`sanitizeSpreadsheetCell`):**
   - Google Sheets `valueInputOption: 'RAW'` never parses formulas — applying `sanitizeSpreadsheetCell` to `RAW` writes (especially `+213...` phone fields) inserts a visible literal `'` into the spreadsheet. Use `sanitizeSpreadsheetCell` strictly for **CSV/Excel exports** or **`USER_ENTERED`** writes, and never on phone columns when writing `RAW`.
5. **Manual-Redirect SSRF Defense (`resolveGoogleMapsCoords`):**
   - Following redirects automatically (`fetch(url)`) lets an attacker pass a URL that `302`-redirects to `http://127.0.0.1` or `169.254.169.254` before the final host is inspected. `resolveGoogleMapsCoords` parses raw coordinates first, enforces an HTTPS-only Google Maps allowlist prior to any network call, uses `redirect: 'manual'`, cancels response bodies immediately, and re-validates every hop.

## Non-Goals
- Does **not** validate Algerian fixed landlines (`02x`), toll-free numbers, or international mobile validity beyond format preservation.
- Deliberately excludes dairas/communes (~1,541 localities) from the core bundle to stay under ~15 KB; commune-level datasets belong in an optional subpath or separate geo package.
- Does **not** perform DNS-rebinding pinning on custom TCP sockets (`redirect: 'manual'` restricts requests solely to official Google Maps HTTPS hosts; pair with server egress controls in hardened deployments).
