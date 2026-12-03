import type { Horse } from '../data/horses';

/** Call when the user likes a horse. It is a match only if the horse likes them back. */
export function addMatch(matches: string[], horse: Horse): string[] {
  if (!horse.likesYou || matches.includes(horse.id)) return matches;
  return [...matches, horse.id];
}
