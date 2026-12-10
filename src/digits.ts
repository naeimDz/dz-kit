/**
 * Converts Arabic-Indic (٠١٢٣٤٥٦٧٨٩) and Extended Arabic-Indic / Persian (۰۱۲۳۴۵۶۷۸۹)
 * digits into ASCII digits ('0'..'9').
 */
export function toAsciiDigits(input: string): string {
  return input
    .replace(/[\u0660-\u0669]/g, (ch) => String(ch.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (ch) => String(ch.charCodeAt(0) - 0x06f0));
}
