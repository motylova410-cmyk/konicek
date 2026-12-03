/** Index of the following horse; wraps around to the first one after the last. */
export function nextIndex(current: number, total: number): number {
  return (current + 1) % total;
}

/** Czech number format, e.g. 0.2 → "0,2" and 1840 → "1 840". */
export function formatNumber(value: number): string {
  return value.toLocaleString('cs-CZ');
}
