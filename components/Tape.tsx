import type { CSSProperties } from 'react';
import styles from './Tape.module.css';

/** Where the middle of the piece is along the edge (percent), its tilt, and its length (1 is normal). */
type Piece = [at: number, tilt: number, long: number];

type CornerProps = {
  left: Piece;
  right: Piece;
  /** Two more at the bottom, for a paper that is held at all four corners. */
  bottom?: [left: Piece, right: Piece];
};

/** The tape on the big papers. Every paper is taped differently. */
export function CornerTapes({ left, right, bottom }: CornerProps) {
  return [left, right, ...(bottom ?? [])].map(([at, tilt, long], i) => (
    // Every other piece is turned over, so its ends look different.
    <span
      key={i}
      aria-hidden="true"
      className={`${styles.tape} ${Math.abs(tilt) > 20 ? styles.steep : ''} ${i > 1 ? styles.bottom : ''}`}
      style={{ left: `${at}%`, '--long': long } as CSSProperties}
    >
      <span style={{ transform: `rotate(${tilt}deg) scaleX(${i % 2 ? -1 : 1})` }} />
    </span>
  ));
}

/** One short piece at the top of a small picture. */
export function SmallTape({ at, tilt }: { at: number; tilt: number }) {
  return (
    <span aria-hidden="true" className={`${styles.tape} ${styles.small}`} style={{ left: `${at}%` }}>
      <span style={{ transform: `rotate(${tilt}deg)` }} />
    </span>
  );
}
