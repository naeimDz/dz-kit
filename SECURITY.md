# Security Policy

## Threat Boundaries
- **`resolveGoogleMapsCoords`**: Enforces an HTTPS-only host and path allowlist across every manual redirect hop (`maps.app.goo.gl`, `goo.gl/maps`, `google.com/maps`, `maps.google.com`) and cancels response bodies to mitigate blind SSRF. Never pass unvalidated third-party URLs to `fetch` directly outside this helper.
- **`sanitizeSpreadsheetCell`**: Neutralizes common spreadsheet formula triggers (`=`, `+`, `-`, `@`, tab, CR) by prefixing `'`. Always prefer writing untrusted inputs with `RAW` input mode in addition to cell sanitization.
- **`parseDzPhone` / `maskPhone`**: Avoid logging `e164`, `local`, or `whatsapp` fields in plaintext telemetry; log `masked` instead.

## Reporting a Vulnerability
Please report security issues privately via GitHub Security Advisories or direct maintainer contact rather than opening a public issue.
