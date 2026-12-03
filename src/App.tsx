import { useEffect, useEffectEvent, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { DecisionButtons } from './components/DecisionButtons';
import { HorseCard } from './components/HorseCard';
import { horses } from './data/horses';
import { nextIndex } from './lib/horseDeck';
import { addMatch } from './lib/matches';

export default function App() {
  const [index, setIndex] = useState(0);
  const [matches, setMatches] = useState<string[]>([]);
  const horse = horses[index];

  const pass = () => setIndex((i) => nextIndex(i, horses.length));
  const like = () => {
    setMatches((current) => addMatch(current, horse));
    pass();
  };

  const handleKey = useEffectEvent((event: KeyboardEvent) => {
    // Leave browser shortcuts (Alt+← is "back") and held-down keys alone.
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft') pass();
    if (event.key === 'ArrowRight') like();
  });

  useEffect(() => {
    const listener = (event: KeyboardEvent) => handleKey(event);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-4 px-6 py-4">
      <AppHeader matchCount={matches.length} />
      <HorseCard horse={horse} />
      <div className="sticky bottom-4 py-2">
        <DecisionButtons onPass={pass} onLike={like} />
      </div>
      <p aria-live="polite" className="sr-only">
        Na řadě je {horse.name}.
      </p>
    </main>
  );
}
