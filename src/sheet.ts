/**
 * Prefixes untrusted user text starting with spreadsheet formula triggers (=, +, -, @, tab, CR)
 * so values cannot execute as formulas when exported or written to Excel/Google Sheets.
 */
export function sanitizeSpreadsheetCell(value: unknown): string {
  const str = String(value ?? '').trim();
  if (!str) return '';
  return /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
}
