import { useState } from 'react';
import { DecisionButtons } from './components/DecisionButtons';
import { HorseCard } from './components/HorseCard';
import { horses } from './data/horses';
import { nextIndex } from './lib/horseDeck';

export default function App() {
  const [index, setIndex] = useState(0);
  const horse = horses[index];
  const showNextHorse = () => setIndex((i) => nextIndex(i, horses.length));

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-4 p-4">
      <h1 className="font-display text-3xl">
        <span aria-hidden="true">🐴 </span>Koníček
      </h1>
      <HorseCard horse={horse} />
      <div className="sticky bottom-4">
        <DecisionButtons onPass={showNextHorse} onLike={showNextHorse} />
      </div>
      <p aria-live="polite" className="sr-only">
        Na řadě je {horse.name}.
      </p>
    </main>
  );
}
