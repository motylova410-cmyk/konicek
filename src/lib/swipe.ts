import type { Decision } from './decisions';

const DISTANCE = 100; // px: a slow drag this far counts
const FLICK_VELOCITY = 500; // px/s: a quick flick counts sooner…
const FLICK_DISTANCE = 30; // …but a mere twitch never does

/** What a released drag means; null sends the card back. */
export function swipeDecision(
  offset: number,
  velocity: number,
): Decision | null {
  const flicked =
    Math.abs(offset) >= FLICK_DISTANCE &&
    Math.abs(velocity) >= FLICK_VELOCITY &&
    Math.sign(offset) === Math.sign(velocity);
  if (Math.abs(offset) < DISTANCE && !flicked) return null;
  return offset > 0 ? 'like' : 'pass';
}
