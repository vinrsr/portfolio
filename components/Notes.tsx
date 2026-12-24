'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { menu } from '@/content/site';
import { Doodle, type DoodleName } from './art/Doodle';
import styles from './Notes.module.css';
import { ChalkLine, Opening } from './Opening';

// Each note looks like its paper on the home page. `turn` and `drift` are how it falls off the board.
const looks: Record<string, { tone: string; doodle?: DoodleName; tilt: number; turn: number; drift: number; wait: number }> = {
  '/': { tone: 'brown', tilt: 1.4, turn: 34, drift: -30, wait: 0.05 },
  '/experience': { tone: 'cream', doodle: 'briefcase', tilt: -1.8, turn: -48, drift: 26, wait: 0.2 },
  '/highlights': { tone: 'white', doodle: 'medal', tilt: 1.2, turn: 62, drift: -44, wait: 0 },
  '/skills': { tone: 'lined', doodle: 'toolbox', tilt: -1.3, turn: -38, drift: 36, wait: 0.28 },
  '/projects': { tone: 'blueprint', doodle: 'rocket', tilt: 1.6, turn: 54, drift: 18, wait: 0.12 },
  '/contact': { tone: 'sticky', doodle: 'envelope', tilt: -1.6, turn: -70, drift: 52, wait: 0.24 },
};

/** Longer than the last note needs to fall (see `fall` in Notes.module.css). */
const FALL_TIME = 1500;

/**
 * Where the notes are while someone scrolls:
 * - rest: at their own place at the top of the page
 * - gone: scrolled out of view together with the page
 * - in: back at the top of the window, after scrolling up a little or at the end of the page
 * - out: sliding away again
 */
type Place = 'rest' | 'gone' | 'in' | 'out';

/**
 * The way to the other pages: small versions of the papers on the home page.
 * The paper you're reading is a bit bigger and has a chalk line under it.
 * On the way back to the home page they fall off the board.
 */
export function Notes() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  // The last page with notes. It's kept on the home page until they have fallen.
  const [page, setPage] = useState(isHome ? null : pathname);
  if (!isHome && page !== pathname) setPage(pathname);
  const falling = isHome && page !== null;

  const spot = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState<Place>('rest');

  useEffect(() => {
    if (!falling) return;
    const timer = setTimeout(() => setPage(null), FALL_TIME);
    return () => clearTimeout(timer);
  }, [falling]);

  useEffect(() => {
    if (isHome) return;
    let last = window.scrollY;
    const onScroll = () => {
      if (!spot.current) return;
      const y = window.scrollY;
      const moved = y - last;
      // The bottom of the place where the notes belong, seen from the top of the window.
      const bottom = spot.current.getBoundingClientRect().top;
      const height = spot.current.previousElementSibling?.getBoundingClientRect().height ?? 0;
      const atEnd = y + window.innerHeight >= document.documentElement.scrollHeight - 40;
      if (Math.abs(moved) > 6) last = y;
      setPlace((now) => {
        if (now === 'rest') return bottom < 0 ? 'gone' : 'rest';
        if (bottom >= height) return 'rest';
        if (atEnd || moved < -6) return 'in';
        if (moved > 6 && now === 'in') return 'out';
        return now;
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      setPlace('rest');
    };
  }, [isHome]);

  if (page === null) return null;
  return (
    <>
      <nav
        className={`${styles.notes} ${falling ? styles.falling : styles[place]}`}
        aria-label="Main"
        aria-hidden={falling || undefined}
        inert={falling}
      >
        {menu.map(({ label, href }) => {
          const { tone, doodle, tilt, turn, drift, wait } = looks[href];
          const isCurrent = href === page;
          return (
            <Link
              key={href}
              href={href}
              aria-current={isCurrent ? 'page' : undefined}
              data-ink={tone === 'blueprint' ? 'white-pen' : 'pen'}
              data-swing={isCurrent || tone === 'sticky' ? undefined : ''}
              className={`${styles.note} ${styles[tone]} ${isCurrent ? styles.current : ''}`}
              style={
                {
                  transform: isCurrent ? undefined : `rotate(${tilt}deg)`,
                  '--turn': `${turn}deg`,
                  '--drift': `${drift}px`,
                  '--wait': `${wait}s`,
                } as CSSProperties
              }
            >
              {isCurrent ? <ChalkLine /> : <Opening />}
              {label}
              {doodle && <Doodle name={doodle} size={23} className={styles.doodle} />}
            </Link>
          );
        })}
      </nav>
      {!falling && <div ref={spot} />}
    </>
  );
}
