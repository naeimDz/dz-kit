/**
 * Prefixes untrusted user text starting with spreadsheet formula triggers (=, +, -, @, tab, CR)
 * so values cannot execute as formulas in CSV/Excel exports or Google Sheets USER_ENTERED mode.
 *
 * NOTE: When writing to Google Sheets with `valueInputOption: 'RAW'`, formulas are never
 * evaluated — do NOT apply this helper to `RAW` cells (especially phone numbers like `+213...`),
 * otherwise a literal leading apostrophe (`'`) will appear in the cell value.
 */
export function sanitizeSpreadsheetCell(value: unknown): string {
  const str = String(value ?? '').trim();
  if (!str) return '';
  return /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
}
