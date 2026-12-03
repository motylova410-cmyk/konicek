import type { Horse } from '../data/horses';
import { formatNumber } from '../lib/horseDeck';

type HorseCardProps = {
  horse: Horse;
};

export function HorseCard({ horse }: HorseCardProps) {
  return (
    <article
      aria-labelledby="horse-name"
      className="flex max-h-176 flex-1 flex-col rounded-card bg-milk p-2 shadow-card"
    >
      <div className="relative min-h-72 flex-1 overflow-hidden rounded-photo">
        <img
          src={`${import.meta.env.BASE_URL}${horse.photo}`}
          alt={`Portrét: ${horse.name}`}
          className="absolute inset-0 size-full object-cover"
        />
      </div>

      <div className="px-3 pt-3 pb-2">
        <h2 id="horse-name" className="font-display text-4xl leading-tight">
          {horse.name}, {horse.age}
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
