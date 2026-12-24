'use client';

import { useLinkStatus } from 'next/link';
import { underline } from './art/paths';
import styles from './Opening.module.css';

/**
 * Goes inside a <Link>. While the next page is loading, a chalk line is drawn below the paper, over and over.
 * Papers can react with `:has([data-opening])`.
 */
export function Opening() {
  const { pending } = useLinkStatus();
  return pending ? <ChalkLine opening /> : null;
}

/** The chalk line itself. Without `opening` it's drawn once and stays. */
export function ChalkLine({ opening = false }: { opening?: boolean }) {
  return (
    <svg
      data-line=""
      data-opening={opening ? '' : undefined}
      aria-hidden="true"
      viewBox="0 0 710 36"
      preserveAspectRatio="none"
      className={`${styles.line} ${opening ? styles.opening : ''}`}
    >
      <path d={underline} fill="#F7C552" />
    </svg>
  );
}
