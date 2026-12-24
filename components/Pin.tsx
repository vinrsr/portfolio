import styles from './Pin.module.css';

/** Where the light hits, the plastic itself, and its dark side. */
const colors = {
  gold: ['#FFE08A', '#EDAA1E', '#A86A08'],
  red: ['#FF9A88', '#D63A2B', '#86170F'],
  pink: ['#FFD0E1', '#EC74A2', '#A5386A'],
  blue: ['#8FC4FF', '#2468BE', '#0F3470'],
};

export type PinColor = keyof typeof colors;

/**
 * A plastic push pin, seen from the front with the light from the top left. `--pin-x` and `--pin-y` on the paper
 * say where its middle is. A paper that swings should turn around it: `transform-origin: var(--pin-x) var(--pin-y)`.
 */
export function Pin({ color = 'gold' }: { color?: PinColor }) {
  const [light, base, dark] = colors[color];
  // Pins of the same color share their gradients, so it doesn't matter that the ids repeat.
  const id = `pin-${color}`;
  return (
    <svg aria-hidden="true" width="34" height="36" viewBox="0 0 34 36" fill="none" className={styles.pin}>
      <defs>
        <radialGradient id={`${id}-shadow`}>
          <stop offset="0.35" stopColor="#060A12" stopOpacity="0.55" />
          <stop offset="1" stopColor="#060A12" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${id}-foot`} cx="0.35" cy="0.3" r="0.8">
          <stop stopColor={base} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
        <linearGradient id={`${id}-neck`} x1="0" y1="0" x2="1" y2="0.6">
          <stop stopColor={base} />
          <stop offset="1" stopColor={dark} />
        </linearGradient>
        <radialGradient id={`${id}-head`} cx="0.34" cy="0.28" r="0.85">
          <stop stopColor={light} />
          <stop offset="0.45" stopColor={base} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
        <linearGradient id={`${id}-top`} x1="0.2" y1="0.1" x2="0.8" y2="0.95">
          <stop stopColor={base} />
          <stop offset="1" stopColor={light} />
        </linearGradient>
      </defs>
      <ellipse cx="21.5" cy="23.5" rx="11.5" ry="9" transform="rotate(35 21.5 23.5)" fill={`url(#${id}-shadow)`} />
      <circle cx="18.3" cy="18.6" r="8.6" fill={`url(#${id}-foot)`} />
      <path d="M11.2 16.2 L22 9.8 L24.6 17.2 L16.4 22.8Z" fill={`url(#${id}-neck)`} />
      <circle cx="15.8" cy="13.6" r="8" fill={dark} fillOpacity="0.55" />
      <circle cx="15.2" cy="12.8" r="7.9" fill={`url(#${id}-head)`} />
      <circle cx="15.3" cy="12.9" r="5.3" fill={`url(#${id}-top)`} fillOpacity="0.75" />
      <path d="M9.6 11.4 A6.4 6.4 0 0 1 14.4 6.6" stroke="#FFFFFF" strokeOpacity="0.8" strokeWidth="1.3" strokeLinecap="round" />
    </svg>
  );
}
