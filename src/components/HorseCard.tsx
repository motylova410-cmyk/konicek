import { useId } from 'react';
import type { Horse } from '../data/horses';
import { formatNumber } from '../lib/horseDeck';

type HorseCardProps = {
  horse: Horse;
};

export function HorseCard({ horse }: HorseCardProps) {
  // Two cards are on screen while one flies away, so the id must be unique.
  const nameId = useId();
  const title = `${horse.name}, ${horse.age}`;
  // Long titles get a smaller size so they stay on one line on narrow phones.
  const titleSize =
    title.length > 13
      ? 'text-3xl'
      : title.length > 10
        ? 'text-4xl'
        : 'text-5xl';

  return (
    <article
      aria-labelledby={nameId}
      className="flex max-h-176 flex-1 flex-col overflow-hidden rounded-card bg-milk shadow-card"
    >
      <div className="relative min-h-72 flex-1 [@media(max-height:700px)]:min-h-56">
        <img
          src={`${import.meta.env.BASE_URL}${horse.photo}`}
          alt={`Portrét: ${horse.name}`}
          draggable={false}
          className="absolute inset-0 size-full object-cover [@media(max-height:700px)]:object-[50%_60%]"
        />
      </div>

      <div className="border-t-2 border-dashed border-chestnut/40 px-5 pt-3 pb-4">
        <h2 id={nameId} className={`font-display ${titleSize} leading-tight`}>
          {title}
        </h2>
        <p className="font-extrabold">
          {horse.breed} · {formatNumber(horse.distanceKm)} km od tebe
        </p>
        <p className="mt-2 leading-snug">{horse.bio}</p>
        <ul aria-label="Zájmy" className="mt-3 flex flex-wrap gap-2">
          {horse.interests.map((interest) => (
            <li
              key={interest}
              className="rounded-pill bg-straw px-3 py-1 text-sm font-semibold"
            >
              {interest}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
