import {
  motion,
  useIsPresent,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type Variants,
} from 'motion/react';
import type { Horse } from '../data/horses';
import type { Decision } from '../lib/decisions';
import { swipeDecision } from '../lib/swipe';
import { HorseCard } from './HorseCard';

type SwipeCardProps = {
  horse: Horse;
  /** The latest decision, so the leaving card flies to the right side. */
  direction: Decision;
  onDecide: (decision: Decision) => void;
};

const flyAway: Variants = {
  enter: { opacity: 0, scale: 0.95 },
  center: { opacity: 1, scale: 1 },
  exit: (direction: Decision) => ({
    x: direction === 'like' ? 600 : -600,
    opacity: 0,
    zIndex: 1,
    transition: { duration: 0.35 },
  }),
};

const swapInPlace: Variants = {
  enter: { opacity: 1 },
  center: { opacity: 1 },
  exit: { opacity: 0, transition: { duration: 0 } },
};

export function SwipeCard({ horse, direction, onDecide }: SwipeCardProps) {
  const reducedMotion = useReducedMotion();
  const isPresent = useIsPresent();
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-250, 250], [-15, 15]);

  return (
    <motion.div
      className="flex min-w-0 cursor-grab flex-col select-none [grid-area:1/1] active:cursor-grabbing"
      style={{ x, rotate: reducedMotion ? 0 : rotate }}
      custom={direction}
      variants={reducedMotion ? swapInPlace : flyAway}
      initial="enter"
      animate="center"
      exit="exit"
      drag={isPresent ? 'x' : false}
      dragSnapToOrigin
      onDragEnd={(_, info) => {
        const decision = swipeDecision(info.offset.x, info.velocity.x);
        if (decision) onDecide(decision);
      }}
      // The card on its way out must not be read or focused any more.
      inert={!isPresent}
    >
      <HorseCard horse={horse} />
    </motion.div>
  );
}
