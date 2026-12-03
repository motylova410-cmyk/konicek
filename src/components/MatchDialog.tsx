import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { Horse } from '../data/horses';
import { pickReply } from '../lib/replies';

type MatchDialogProps = {
  horse: Horse;
  onClose: () => void;
};

const circle =
  'size-28 rounded-pill border-4 border-chestnut bg-straw overflow-hidden';

export function MatchDialog({ horse, onClose }: MatchDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [reply, setReply] = useState('');

  // Layout effect: close() has to run while the dialog is still in the page,
  // otherwise focus does not return to where it was.
  useLayoutEffect(() => {
    const dialog = dialogRef.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      // The close event arrives late, so ignore it if the dialog is open again
      // (React runs effects twice in development).
      onClose={(event) => {
        if (!event.currentTarget.open) onClose();
      }}
      className="m-auto w-[calc(100%-3rem)] max-w-sm rounded-card bg-milk p-6 text-center text-chestnut shadow-card backdrop:bg-chestnut/70"
    >
      <h2 id={titleId} className="font-display text-4xl">
        Je to shoda! <span aria-hidden="true">💘</span>
      </h2>

      <div className="mt-6 flex justify-center gap-3">
        <div
          aria-hidden="true"
          className={`${circle} flex items-center justify-center font-display text-3xl`}
        >
          TY
        </div>
        <div className={circle}>
          <img
            src={`${import.meta.env.BASE_URL}${horse.photo}`}
            alt={`Portrét: ${horse.name}`}
            className="size-full object-cover"
          />
        </div>
      </div>

      <p className="mt-5 text-lg font-extrabold">
        Ty a {horse.name} se máte rádi.
      </p>

      <p
        role="status"
        className="mt-3 rounded-card bg-blush px-4 py-3 font-semibold empty:hidden"
      >
        {reply && `${horse.name}: ${reply}`}
      </p>

      <button
        type="button"
        onClick={() => setReply(pickReply(Math.random()))}
        className="mt-4 w-full cursor-pointer rounded-pill bg-pink px-5 py-3 text-lg font-extrabold text-milk shadow-button focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-chestnut"
      >
        Napsat zprávu
      </button>
      <button
        type="button"
        onClick={onClose}
        className="mt-3 cursor-pointer rounded-pill px-4 py-2 font-extrabold underline underline-offset-4 focus-visible:outline-4 focus-visible:outline-chestnut"
      >
        Hledat dál
      </button>
    </dialog>
  );
}
