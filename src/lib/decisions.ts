import type { Horse } from '../data/horses';

export type Decision = 'like' | 'pass';

/** What the user decided, by horse id. Matches and remaining horses follow from it. */
export type Decisions = Record<string, Decision>;

/** Records a decision. A horse that was already decided keeps the first one. */
export function decide(
  decisions: Decisions,
  horseId: string,
  decision: Decision,
): Decisions {
  if (Object.hasOwn(decisions, horseId)) return decisions;
  return { ...decisions, [horseId]: decision };
}

/** It is a match only if the user likes a horse that likes them back. */
export function isMatch(horse: Horse, decision: Decision | undefined): boolean {
  return decision === 'like' && horse.likesYou;
}

export function getMatches(horses: Horse[], decisions: Decisions): Horse[] {
  return horses.filter((horse) => isMatch(horse, decisions[horse.id]));
}

/** Horses without a decision, in their original order. */
export function getRemaining(horses: Horse[], decisions: Decisions): Horse[] {
  return horses.filter((horse) => !Object.hasOwn(decisions, horse.id));
}
