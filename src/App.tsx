import { AnimatePresence } from 'motion/react';
import { useEffect, useEffectEvent, useState } from 'react';
import { AppHeader } from './components/AppHeader';
import { DecisionButtons } from './components/DecisionButtons';
import { EmptyDeck } from './components/EmptyDeck';
import { MatchDialog } from './components/MatchDialog';
import { MatchList } from './components/MatchList';
import { SwipeCard } from './components/SwipeCard';
import { horses, type Horse } from './data/horses';
import {
  decide,
  getMatches,
  getRemaining,
  isMatch,
  type Decision,
} from './lib/decisions';
import { browserStorage, loadDecisions, saveDecisions } from './lib/storage';

export default function App() {
  const [decisions, setDecisions] = useState(() =>
    loadDecisions(browserStorage()),
  );
  const [direction, setDirection] = useState<Decision>('like');
  const [matched, setMatched] = useState<Horse | null>(null);
  // 'back' is the swiping screen again, after a visit to the matches.
  const [screen, setScreen] = useState<'swipe' | 'matches' | 'back'>('swipe');
  const matches = getMatches(horses, decisions);
  const horse = getRemaining(horses, decisions).at(0);

  useEffect(() => saveDecisions(browserStorage(), decisions), [decisions]);

  const choose = (decision: Decision) => {
    if (!horse || matched || screen === 'matches') return;
    setDirection(decision);
    setDecisions((current) => decide(current, horse.id, decision));
    if (isMatch(horse, decision)) setMatched(horse);
  };

  const handleKey = useEffectEvent((event: KeyboardEvent) => {
    // Leave browser shortcuts (Alt+← is "back") and held-down keys alone.
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft') choose('pass');
    if (event.key === 'ArrowRight') choose('like');
  });

  useEffect(() => {
    const listener = (event: KeyboardEvent) => handleKey(event);
    window.addEventListener('keydown', listener);
    return () => window.removeEventListener('keydown', listener);
  }, []);

  return (
    // Clipped so that a card flying away never makes the page scroll sideways.
    <div className="overflow-x-clip">
      <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-4 px-6 py-4">
        {screen === 'matches' ? (
          <MatchList matches={matches} onBack={() => setScreen('back')} />
        ) : (
          <>
            <AppHeader
              matchCount={matches.length}
              onShowMatches={() => setScreen('matches')}
              focusMatches={screen === 'back'}
            />

            {horse ? (
              <>
                {/* Both cards share one grid cell while one leaves and the next arrives. */}
                <div className="grid max-h-176 flex-1 grid-cols-1">
                  <AnimatePresence initial={false} custom={direction}>
                    <SwipeCard
                      key={horse.id}
                      horse={horse}
                      direction={direction}
                      onDecide={choose}
                    />
                  </AnimatePresence>
                </div>
                <div className="sticky bottom-4 py-2">
                  <DecisionButtons
                    onPass={() => choose('pass')}
                    onLike={() => choose('like')}
                  />
                </div>
              </>
            ) : (
              // Waits for the match dialog, so that it can take focus.
              !matched && <EmptyDeck onRestart={() => setDecisions({})} />
            )}

            {matched && (
              <MatchDialog horse={matched} onClose={() => setMatched(null)} />
            )}

            <p aria-live="polite" className="sr-only">
              {horse ? `Na řadě je ${horse.name}.` : 'Koně došli.'}
            </p>
          </>
        )}
      </main>
    </div>
  );
}
