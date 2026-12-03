import { useEffect, useRef } from 'react';
import type { Horse } from '../data/horses';

type MatchListProps = {
  matches: Horse[];
  onBack: () => void;
};

export function MatchList({ matches, onBack }: MatchListProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The button that led here is gone; move focus to the new screen.
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <section className="flex flex-1 flex-col items-start gap-6">
      <button
        type="button"
        onClick={onBack}
        className="cursor-pointer rounded-pill py-2 pr-3 font-extrabold focus-visible:outline-4 focus-visible:outline-chestnut"
      >
        <span aria-hidden="true">← </span>Zpět
      </button>

      <h2 ref={headingRef} tabIndex={-1} className="font-display text-4xl">
        Tvoje shody
      </h2>

      {matches.length > 0 ? (
        <ul className="grid w-full grid-cols-3 gap-x-4 gap-y-6">
          {matches.map((horse) => (
            <li key={horse.id} className="text-center">
              <div className="aspect-square overflow-hidden rounded-pill border-4 border-chestnut bg-milk">
                {/* The name below says it all, so the picture stays silent. */}
                <img
                  src={`${import.meta.env.BASE_URL}${horse.photo}`}
                  alt=""
                  className="size-full object-cover"
                />
              </div>
              <p className="mt-2 font-extrabold">{horse.name}</p>
            </li>
          ))}
          {/* Two free stalls, waiting for the next matches. */}
          {[0, 1].map((slot) => (
            <li key={slot} aria-hidden="true">
              <div className="aspect-square rounded-pill border-4 border-dashed border-chestnut/40" />
            </li>
          ))}
        </ul>
      ) : (
        <p className="w-full rounded-card border-4 border-dashed border-chestnut/40 bg-milk px-6 py-10 text-center text-xl font-extrabold">
          Zatím žádná shoda… Swipuj dál! <span aria-hidden="true">🐴💔</span>
        </p>
      )}
    </section>
  );
}
