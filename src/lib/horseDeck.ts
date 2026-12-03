/** Czech number format, e.g. 0.2 → "0,2" and 1840 → "1 840". */
export function formatNumber(value: number): string {
  return value.toLocaleString('cs-CZ');
}
