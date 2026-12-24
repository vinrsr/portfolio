import { Fragment } from 'react';
import styles from './Points.module.css';

// The hand-drawn dashes are all turned a little differently.
const tilts = [-9, -4, 2, 1, -8, -7, 0, 3, -3, -1, -2, -6];

/** Turns `**word**` into bold. */
const withBold = (text: string) =>
  text.split('**').map((part, i) => <Fragment key={i}>{i % 2 ? <b className={styles.bold}>{part}</b> : part}</Fragment>);

export function Points({ points, className = '' }: { points: string[]; className?: string }) {
  return (
    <ul className={`${styles.points} ${className}`}>
      {points.map((point, i) => (
        <li key={point}>
          <span aria-hidden="true" className={styles.dash} style={{ transform: `rotate(${tilts[i % tilts.length]}deg)` }} />
          {withBold(point)}
        </li>
      ))}
    </ul>
  );
}
