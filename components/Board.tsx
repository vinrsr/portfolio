import type { ReactNode } from 'react';
import { boardFibreDark, boardFibreLight } from './art/paths';
import styles from './Board.module.css';

/** The dark pinboard with its wooden frame. */
export function Board({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div data-ink="chalk" data-ink-board className={`${styles.board} ${className}`}>
      <svg aria-hidden="true" width="100%" height="100%" className={styles.fibre}>
        <defs>
          <pattern id="fibre" width="260" height="260" patternUnits="userSpaceOnUse">
            <path d={boardFibreLight} fill="none" stroke="#FFFFFF" strokeOpacity=".075" strokeLinecap="round" />
            <path d={boardFibreDark} fill="none" stroke="#000000" strokeOpacity=".2" strokeLinecap="round" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#fibre)" />
      </svg>
      {children}
    </div>
  );
}
