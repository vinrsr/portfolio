import type { ReactNode } from 'react';
import styles from './StickyNote.module.css';

/** The big sticky note on the contact page. It's stuck to the board, so it doesn't move. */
export function StickyNote({ children }: { children: ReactNode }) {
  return (
    <section className={styles.note}>
      <span aria-hidden="true" className={styles.cornerShadow} />
      <div data-ink="pen" className={styles.paper}>{children}</div>
    </section>
  );
}
