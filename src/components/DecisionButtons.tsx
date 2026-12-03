type DecisionButtonsProps = {
  onPass: () => void;
  onLike: () => void;
};

const buttonBase =
  'rounded-pill shadow-button focus-visible:outline-chestnut flex size-22 [@media(max-height:700px)]:size-18 cursor-pointer items-center justify-center focus-visible:outline-4 focus-visible:outline-offset-4 motion-safe:transition-transform motion-safe:hover:scale-105 motion-safe:active:scale-90';

export function DecisionButtons({ onPass, onLike }: DecisionButtonsProps) {
  return (
    <div className="flex justify-center gap-18">
      <button
        type="button"
        onClick={onPass}
        aria-label="Ne, díky"
        className={`${buttonBase} bg-milk text-carrot`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-10">
          <path
            d="M6 6l12 12M18 6L6 18"
            fill="none"
            stroke="currentColor"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
      <button
        type="button"
        onClick={onLike}
        aria-label="Líbí se mi"
        className={`${buttonBase} bg-pink text-milk`}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-11">
          <path
            d="M12 21C5 16 2 12.500 2 8.500 2 5.500 4.400 3 7.400 3c1.900 0 3.600 1 4.600 2.600C13 4 14.700 3 16.600 3 19.600 3 22 5.500 22 8.500c0 4-3 7.500-10 12.500z"
            fill="currentColor"
          />
        </svg>
      </button>
    </div>
  );
}
