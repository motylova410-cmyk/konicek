import { describe, expect, test } from 'vitest';
import { loadDecisions, saveDecisions, STORAGE_KEY } from './storage';

function fakeStorage(initial?: string) {
  const data = new Map<string, string>();
  if (initial !== undefined) data.set(STORAGE_KEY, initial);
  return {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => void data.set(key, value),
  };
}

const broken = {
  getItem: (): string => {
    throw new Error('zakázáno');
  },
  setItem: () => {
    throw new Error('plno');
  },
};

describe('ukládání rozhodnutí', () => {
  test('co uloží, to zase načte', () => {
    const storage = fakeStorage();
    saveDecisions(storage, { bara: 'like', pepik: 'pass' });
    expect(loadDecisions(storage)).toEqual({ bara: 'like', pepik: 'pass' });
  });

  test('prázdné úložiště znamená čistý začátek', () => {
    expect(loadDecisions(fakeStorage())).toEqual({});
    expect(loadDecisions(undefined)).toEqual({});
  });

  test.each(['nesmysl{', 'null', '42', '["like"]'])(
    'poškozená data „%s“ zahodí',
    (raw) => {
      expect(loadDecisions(fakeStorage(raw))).toEqual({});
    },
  );

  test('neznámé hodnoty vynechá', () => {
    const storage = fakeStorage('{"bara":"like","max":"možná"}');
    expect(loadDecisions(storage)).toEqual({ bara: 'like' });
  });

  test('nedostupné úložiště appku neshodí', () => {
    expect(loadDecisions(broken)).toEqual({});
    expect(() => saveDecisions(broken, {})).not.toThrow();
  });
});
