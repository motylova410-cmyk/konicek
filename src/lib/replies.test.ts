import { describe, expect, test } from 'vitest';
import { horseReplies, pickReply } from './replies';

describe('pickReply', () => {
  test('umí vybrat první i poslední hlášku', () => {
    expect(pickReply(0)).toBe(horseReplies[0]);
    expect(pickReply(0.999)).toBe(horseReplies.at(-1));
  });
});
