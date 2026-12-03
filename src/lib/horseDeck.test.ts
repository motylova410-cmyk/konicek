import { describe, expect, test } from 'vitest';
import { formatNumber, nextIndex } from './horseDeck';

describe('nextIndex', () => {
  test('posune na dalšího koně', () => {
    expect(nextIndex(0, 12)).toBe(1);
  });

  test('po posledním koni začne od začátku', () => {
    expect(nextIndex(11, 12)).toBe(0);
  });
});

describe('formatNumber', () => {
  test('píše desetinnou čárku', () => {
    expect(formatNumber(0.2)).toBe('0,2');
  });

  test('odděluje tisíce nezlomitelnou mezerou', () => {
    expect(formatNumber(1840)).toBe('1 840');
  });
});
