type AppHeaderProps = {
  matchCount: number;
};

export function AppHeader({ matchCount }: AppHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-2">
      <h1 className="font-display text-3xl">
        <span aria-hidden="true">🐴 </span>Koníček
      </h1>
      <p
        role="status"
        className="rounded-pill border-2 border-chestnut bg-milk px-4 py-1.5 font-extrabold"
      >
        <span aria-hidden="true">💘 </span>Shody ({matchCount})
      </p>
    </header>
  );
}
