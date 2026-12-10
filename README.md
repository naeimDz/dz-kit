# `@naeimdz/dz-kit`

Zero-dependency TypeScript toolkit for Algerian production systems: mobile phone normalization, 58-wilaya resolution, SSRF-hardened Google Maps coordinate extraction, DZD/centime helpers, and spreadsheet formula neutralization.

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

const phone = parseDzPhone('+213 0770 52 64 54');
// { valid: true, local: '0770526454', whatsapp: '213770526454', e164: '+213770526454', carrier: 'Djezzy', masked: '2137****54' }

const wilaya = findWilaya('16- الجزائر العاصمة');
// { code: 16, nameAr: 'الجزائر العاصمة', nameFr: 'Alger' }

const coords = await resolveGoogleMapsCoords('https://maps.app.goo.gl/...');
// { lat: 36.7613609, lng: 2.9907876 } | null

const safeName = sanitizeSpreadsheetCell('=IMPORTXML(...)');
// "'=IMPORTXML(...)"

formatDzd(30000, 'ar-DZ'); // "30٬000 دج"
```

## Design Decisions & Trade-offs
1. **Explicit International Prefix Protection (`parseDzPhone`):**
   Many naive Algerian normalizers prepend `213` to any number with `length >= 9` that does not start with `213`, silently corrupting diaspora numbers (`+33...`, `0033...`). `parseDzPhone` handles local (`05/06/07`), `+213`, `00213`, and common double-zero inputs (`+213 0770...`), while preserving explicit foreign prefixes as `valid: false` (non-DZ) with their original international digits intact.
2. **Manual-Redirect SSRF Defense (`resolveGoogleMapsCoords`):**
   Following redirects automatically (`fetch(url)`) allows an attacker to pass a short link that `302`-redirects to `http://127.0.0.1` or cloud metadata (`169.254.169.254`), executing a blind SSRF before the final URL can be inspected. `resolveGoogleMapsCoords` checks raw coordinates first, validates URLs against an HTTPS-only Google Maps allowlist before any network call, uses `redirect: 'manual'`, cancels response bodies immediately, and re-validates every redirect hop.
3. **Zero Runtime Dependencies & Dual ESM/CJS Exports:**
   Ships pure TypeScript compiled with `tsup` (`sideEffects: false`) so it works identically in Next.js, Vite, Edge runtimes, and Node.js.

## Non-Goals
- Does **not** validate Algerian fixed landlines (`02x`), toll-free numbers, or international mobile validity beyond format preservation.
- Ships the canonical 58-wilaya dataset (`01–58`); newer administrative subdivisions should be mapped or extended at the application routing layer if required.
- Does **not** perform DNS-rebinding pinning on custom TCP sockets (`redirect: 'manual'` restricts requests solely to official Google Maps HTTPS hosts).
