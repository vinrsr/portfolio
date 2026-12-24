import styles from './Toggle.module.css';

/** The clickable line of a <details>: its words change when it is open. */
export function Toggle({ open, close }: { open: string; close: string }) {
  return (
    <summary className={styles.toggle}>
      <span className={`link ${styles.open}`}>{open}</span>
      <span className={`link ${styles.close}`}>{close}</span>
      <svg
        aria-hidden="true"
        width="20"
        height="16"
        viewBox="0 0 20 16"
        fill="none"
        stroke="#1F5FA8"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 4 Q7 9 10 12 Q13 8 17 3" />
      </svg>
    </summary>
  );
}
