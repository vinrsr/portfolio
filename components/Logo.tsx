'use client';

import { useEffect, useRef } from 'react';
import { switchLight } from './lightSwitch';
import styles from './Logo.module.css';
import { createRope, type Rope } from './rope';

// How it hangs before the simulation starts, and always when reduced motion is on.
const STILL_ROPE = 'M95 -240 Q93.6 -60 94 58';

/**
 * The paper sign, hanging from a rope. It can be grabbed and thrown. A pull down switches the light, a very hard pull
 * breaks the rope. It's not a link: the notes have Home.
 */
export function Logo() {
  const box = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const strands = useRef<SVGGElement>(null);
  const knots = useRef<SVGGElement>(null);
  const threads = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!box.current || !card.current || !strands.current || !knots.current || !threads.current) return;
    const sign = card.current;
    const parts = { box: box.current, card: sign, strands: strands.current, knots: knots.current, threads: threads.current, onPull: switchLight };
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let rope: Rope | null = null;
    const update = () => {
      rope?.destroy();
      rope = reduced.matches ? null : createRope(parts);
    };
    // Nothing moves then, so a click is enough.
    const onClick = (event: MouseEvent) => {
      if (reduced.matches) switchLight({ x: event.clientX, y: event.clientY });
    };
    update();
    sign.addEventListener('click', onClick);
    reduced.addEventListener('change', update);
    return () => {
      sign.removeEventListener('click', onClick);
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
        <path ref={threads} stroke="#DCC996" strokeWidth="1.3" strokeLinecap="round" />
        <g ref={knots}>
          {[0, 1, 2].map((i) => (
            <g key={i} display="none">
              <path d="M-3 3 L-9 9 M3 2 L10 6" stroke="#8F7642" strokeWidth="4" strokeLinecap="round" />
              <path d="M-3 3 L-9 9 M3 2 L10 6" stroke="#DCC996" strokeWidth="2.2" strokeLinecap="round" />
              <ellipse rx="6.6" ry="5.6" fill="#DCC996" stroke="#8F7642" strokeWidth="1.3" />
              <path d="M-5.6 -1.6 Q0 -4.6 5.4 1.4 M-5 2.4 Q-1 -1 3 4" stroke="#8F7642" strokeWidth="1.3" strokeLinecap="round" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}
