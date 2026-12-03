import { describe, expect, test } from 'vitest';
import { horses } from '../data/horses';
import { addMatch } from './matches';

const likesBack = horses.find((h) => h.likesYou)!;
const doesNotLikeBack = horses.find((h) => !h.likesYou)!;

describe('addMatch', () => {
  test('přidá koně, kterému se líbíš', () => {
    expect(addMatch([], likesBack)).toEqual([likesBack.id]);
  });

  test('nepřidá koně, kterému se nelíbíš', () => {
    expect(addMatch([], doesNotLikeBack)).toEqual([]);
  });

  test('stejného koně nezapočítá dvakrát', () => {
    expect(addMatch([likesBack.id], likesBack)).toEqual([likesBack.id]);
  });
});
