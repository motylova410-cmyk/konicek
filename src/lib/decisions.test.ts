import { describe, expect, test } from 'vitest';
import { horses } from '../data/horses';
import { decide, getMatches, getRemaining, isMatch } from './decisions';

const likesBack = horses.find((h) => h.likesYou)!;
const doesNotLikeBack = horses.find((h) => !h.likesYou)!;

describe('decide', () => {
  test('zapíše rozhodnutí a původní objekt nechá být', () => {
    const before = {};
    expect(decide(before, 'bara', 'like')).toEqual({ bara: 'like' });
    expect(before).toEqual({});
  });

  test('už rozhodnutého koně nepřepíše', () => {
    expect(decide({ bara: 'pass' }, 'bara', 'like')).toEqual({ bara: 'pass' });
  });
});

describe('isMatch', () => {
  test('♥ koni, kterému se líbíš, je shoda', () => {
    expect(isMatch(likesBack, 'like')).toBe(true);
  });

  test('♥ koni, kterému se nelíbíš, není shoda', () => {
    expect(isMatch(doesNotLikeBack, 'like')).toBe(false);
  });

  test('odmítnutý ani neviděný kůň není shoda', () => {
    expect(isMatch(likesBack, 'pass')).toBe(false);
    expect(isMatch(likesBack, undefined)).toBe(false);
  });
});

describe('getMatches', () => {
  test('vrátí jen vzájemné sympatie', () => {
    const decisions = {
      [likesBack.id]: 'like',
      [doesNotLikeBack.id]: 'like',
    } as const;
    expect(getMatches(horses, decisions)).toEqual([likesBack]);
  });
});

describe('getRemaining', () => {
  test('na začátku zbývají všichni', () => {
    expect(getRemaining(horses, {})).toEqual(horses);
  });

  test('vynechá rozhodnuté koně a zachová pořadí', () => {
    expect(getRemaining(horses, { [horses[0].id]: 'pass' })).toEqual(
      horses.slice(1),
    );
  });

  test('po projetí všech nezbývá nikdo', () => {
    const all = Object.fromEntries(horses.map((h) => [h.id, 'pass' as const]));
    expect(getRemaining(horses, all)).toEqual([]);
  });
});
