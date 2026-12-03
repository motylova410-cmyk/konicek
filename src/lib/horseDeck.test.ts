import { describe, expect, test } from 'vitest';
import { formatNumber } from './horseDeck';

describe('formatNumber', () => {
  test('píše desetinnou čárku', () => {
    expect(formatNumber(0.2)).toBe('0,2');
  });

  test('odděluje tisíce nezlomitelnou mezerou', () => {
    expect(formatNumber(1840)).toBe('1 840');
  });
});
