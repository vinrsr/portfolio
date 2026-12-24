'use client';

import { useEffect, useRef } from 'react';
import styles from './Logo.module.css';
import { createRope, type Rope } from './rope';

// How it hangs before the simulation starts, and always when reduced motion is on.
const STILL_ROPE = 'M95 -240 Q93.6 -60 94 58';

/** The paper sign, hanging from a rope. It can be grabbed and thrown. It's not a link: the notes have Home. */
export function Logo() {
  const box = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const strands = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!box.current || !card.current || !strands.current) return;
    const parts = { box: box.current, card: card.current, strands: strands.current };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rope: Rope | null = null;
    const update = () => {
      rope?.destroy();
      rope = reduced.matches ? null : createRope(parts);
    };
    update();
    reduced.addEventListener('change', update);
    return () => {
      reduced.removeEventListener('change', update);
      rope?.destroy();
    };
  }, []);

  return (
    <div ref={box} className={styles.box}>
      <div ref={card} data-ink="pen" className={styles.card}>
        <svg aria-hidden="true" width="184" height="68" viewBox="0 46 184 68" className={styles.paper}>
          <path d="M2 48 L92 46.5 L183 48 L182 112 L90 113.5 L3 112Z" fill="#FEFDFA" />
          <ellipse cx="94" cy="59" rx="8" ry="7.4" fill="#18212E" />
        </svg>
        <b className={styles.name}>
          VINRSR<span className={styles.dot}>.</span>
        </b>
      </div>
      <svg aria-hidden="true" width="184" height="118" viewBox="0 0 184 118" fill="none" className={styles.rope}>
        <g ref={strands} strokeLinecap="round" strokeLinejoin="round">
          <path d={STILL_ROPE} stroke="#0E1520" strokeOpacity=".4" strokeWidth="5" transform="translate(2.5 0)" />
          <path d={STILL_ROPE} stroke="#8F7642" strokeWidth="6" />
          <path d={STILL_ROPE} stroke="#DCC996" strokeWidth="3.8" />
          <path d={STILL_ROPE} stroke="#A98F58" strokeWidth="3.8" strokeDasharray="1.2 6.5" strokeLinecap="butt" />
        </g>
      </svg>
    </div>
  );
}
