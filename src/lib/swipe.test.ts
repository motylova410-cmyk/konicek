import { describe, expect, test } from 'vitest';
import { swipeDecision } from './swipe';

describe('swipeDecision', () => {
  test('daleko doprava je ano, daleko doleva ne', () => {
    expect(swipeDecision(150, 0)).toBe('like');
    expect(swipeDecision(-150, 0)).toBe('pass');
  });

  test('krátké pomalé tažení kartu vrátí', () => {
    expect(swipeDecision(60, 100)).toBeNull();
    expect(swipeDecision(0, 0)).toBeNull();
  });

  test('rychlé švihnutí stačí i na kratší vzdálenost', () => {
    expect(swipeDecision(50, 800)).toBe('like');
    expect(swipeDecision(-50, -800)).toBe('pass');
  });

  test('drobné cuknutí nebo švih zpátky se nepočítá', () => {
    expect(swipeDecision(10, 2000)).toBeNull();
    expect(swipeDecision(50, -800)).toBeNull();
  });
});
