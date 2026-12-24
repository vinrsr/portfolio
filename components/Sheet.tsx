import edges from './art/edges.module.css';
import styles from './Sheet.module.css';

type Props = {
  tone: 'white' | 'cream' | 'blueprint' | 'brown';
  /** The torn edge, from art/edges.module.css. */
  edge: string;
  /** A second sheet behind this one: its edge and how far it is turned. */
  below?: { edge: string; tilt: number };
  /** Lines every 32px, placed for a full page or for a plain list. The text on them uses a 32px line height. */
  lines?: 'page' | 'list';
  /** The vertical line on the left of the Skills page. */
  margin?: boolean;
};

// Far longer than any page, also on a small phone with everything opened.
const ruledLines = Array.from({ length: 500 }, (_, i) => `M-4 ${i * 32 - 14.5}H1400`).join('');
const blueprintGrid =
  Array.from({ length: 58 }, (_, i) => `M${17 + i * 24} -4V7000`).join('') +
  Array.from({ length: 290 }, (_, i) => `M-4 ${13 + i * 24}H1400`).join('');

const lineColor = { white: '#C8D2DF', cream: '#E0CE9B', blueprint: '', brown: '' };

/**
 * Looks like `--paper-shadow`. That one has to blur the whole paper again for every frame while a story opens, and this
 * is a lot less work: a soft shadow of a simple box, and a thin dark line that follows the torn edge.
 */
function Shadow({ edge }: { edge: string }) {
  return (
    <>
      <span className={styles.shadow} />
      <span className={`${styles.paper} ${styles.rim} ${edges[edge]}`} />
    </>
  );
}

/** The paper behind a section. The section itself needs `position: relative; z-index: 0`. */
export function Sheet({ tone, edge, below, lines, margin }: Props) {
  return (
    <>
      {below && (
        <span
          aria-hidden="true"
          className={`${styles.layer} ${styles.below}`}
          style={{ transform: `rotate(${below.tilt}deg)` }}
        >
          <Shadow edge={below.edge} />
          <span className={`${styles.paper} ${styles[`${tone}Below`]} ${edges[below.edge]}`} />
        </span>
      )}
      <span aria-hidden="true" className={styles.layer}>
        <Shadow edge={edge} />
        <span className={`${styles.paper} ${styles[tone]} ${edges[edge]}`}>
          {(lines || tone === 'blueprint') && (
            <svg width="100%" height="100%" className={styles.pattern}>
              {tone === 'blueprint' && (
                <path d={blueprintGrid} fill="none" stroke="#FFFFFF" strokeOpacity=".125" strokeWidth="1.2" />
              )}
              {lines && (
                <g className={styles[`${lines}Lines`]}>
                  <path d={ruledLines} fill="none" stroke={lineColor[tone]} strokeWidth="1.35" />
                </g>
              )}
              {margin && (
                <path
                  className={styles.margin}
                  d="M86.5 -4Q85.6 400 87 800T86.5 1800V7000"
                  fill="none"
                  stroke="#1F5FA8"
                  strokeOpacity=".55"
                  strokeWidth="1.8"
                />
              )}
            </svg>
          )}
        </span>
      </span>
    </>
  );
}
