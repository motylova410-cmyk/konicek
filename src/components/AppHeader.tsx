type AppHeaderProps = {
  matchCount: number;
  onShowMatches: () => void;
  /** Set after coming back from the matches, so keyboard users keep their place. */
  focusMatches: boolean;
};

export function AppHeader({
  matchCount,
  onShowMatches,
  focusMatches,
}: AppHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-2">
      <h1 className="font-display text-3xl">
        <span aria-hidden="true">🐴 </span>Koníček
      </h1>
      <button
        type="button"
        onClick={onShowMatches}
        autoFocus={focusMatches}
        className="cursor-pointer rounded-pill border-2 border-chestnut bg-milk px-4 py-1.5 font-extrabold hover:bg-blush focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-chestnut"
      >
        <span aria-hidden="true">💘 </span>Shody ({matchCount})
      </button>
    </header>
  );
}
