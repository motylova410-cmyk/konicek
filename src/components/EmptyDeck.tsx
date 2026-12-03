import { useEffect, useRef } from 'react';

type EmptyDeckProps = {
  onRestart: () => void;
};

export function EmptyDeck({ onRestart }: EmptyDeckProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);

  // The decision buttons are gone now; don't leave keyboard focus nowhere.
  useEffect(() => headingRef.current?.focus(), []);

  return (
    <section className="flex flex-col items-center gap-4 rounded-card border-4 border-dashed border-chestnut/40 bg-milk px-6 py-10 text-center">
      <p aria-hidden="true" className="text-7xl">
        🐎💨
      </p>
      <h2 ref={headingRef} tabIndex={-1} className="font-display text-4xl">
        Koně došli!
      </h2>
      <p className="text-lg leading-snug">
        Tohle byla celá stáj. Zbytek se schoval v kukuřici a dělá, že tam není.
      </p>
      <button
        type="button"
        onClick={onRestart}
        className="mt-2 cursor-pointer rounded-pill bg-pink px-8 py-3 text-lg font-extrabold text-milk shadow-button focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-chestnut"
      >
        Začít znovu
      </button>
      <p className="text-sm font-semibold">
        Smaže i shody. Koně mají naštěstí krátkou paměť.
      </p>
    </section>
  );
}
