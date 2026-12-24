'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { labels } from '@/content/site';
import { colorOf, createInk, toneAt, warmUp, type Ink, type Tone, type Tool } from './ink';
import { useDark } from './lightSwitch';
import styles from './Chalk.module.css';

/** Easy to see on the board and on most papers. */
const COLORS = [
  { name: labels.white, value: '#ffffff' },
  { name: labels.yellow, value: '#f7c552' },
  { name: labels.orange, value: '#f0802f' },
  { name: labels.pink, value: '#ff7eb0' },
  { name: labels.lightBlue, value: '#5cb8ff' },
];

/** The mouse becomes a piece of chalk or a pen, in the color it writes. */
function cursorFor(tone: Tone, color: string) {
  const line = "stroke='#18212e' stroke-opacity='.6'";
  const drawing =
    tone === 'chalk'
      ? `<path d='M3 34L31 4q3-2 6 1t1 6L10 41q-3 1-6-1t-1-6z' fill='${color}' ${line}/><path d='M10 41L38 11q1-2 .5-4L7 39z' fill='#18212e' fill-opacity='.18'/>`
      : `<path d='M2 42l4-12L30 5q3-2 6 1t2 6L14 38z' fill='${color}' stroke='#fff' stroke-width='3'/><path d='M2 42l4-12L30 5q3-2 6 1t2 6L14 38z' fill='${color}' ${line}/><path d='M2 42l4-12 8 8z' fill='#f2dfb6'/><path d='M2 42l1.7-5 3.3 3.3z' fill='${color}' ${line}/>`;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44'>${drawing}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${tone === 'chalk' ? '5 39' : '2 42'}, crosshair`;
}

/**
 * A piece of chalk to draw on the board and the papers, just for fun. Only while it's picked up, a cover over the page
 * catches the mouse. So without it, links, text and scrolling work as always.
 */
export function Chalk() {
  const pathname = usePathname();
  const ink = useRef<Ink | null>(null);
  const drawing = useRef<number | null>(null);
  const glow = useRef<HTMLCanvasElement>(null);
  const dark = useDark();
  const [tool, setTool] = useState<Tool | null>(null);
  /** Empty: the color that fits the paper. */
  const [color, setColor] = useState<string | null>(null);
  const [custom, setCustom] = useState('#8b6cf0');
  const isCustom = color !== null && !COLORS.some(({ value }) => value === color);

  const pick = (next: string | null) => {
    setColor(next);
    setTool('draw');
  };

  useEffect(() => {
    const board = document.querySelector<HTMLElement>('[data-ink-board]');
    if (!board) return;
    ink.current ??= createInk(board);
    return ink.current.show(pathname);
  }, [pathname]);

  useEffect(() => {
    if (dark && glow.current) return ink.current?.glow(glow.current);
  }, [dark]);

  useEffect(() => {
    if (!tool) return;
    warmUp();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setTool(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      // Put back or swapped halfway a line.
      drawing.current = null;
      ink.current?.end();
    };
  }, [tool]);

  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!tool || event.button !== 0 || !event.isPrimary) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    drawing.current = event.pointerId;
    ink.current?.start({ x: event.clientX, y: event.clientY }, tool, color);
  };

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (tool === 'draw') {
      const tone = toneAt({ x: event.clientX, y: event.clientY });
      const look = `${tone} ${color}`;
      const cover = event.currentTarget;
      if (cover.dataset.look !== look) {
        cover.dataset.look = look;
        cover.style.cursor = cursorFor(tone, color ?? colorOf(tone));
      }
    }
    if (drawing.current !== event.pointerId) return;
    // The browser didn't tell that the button was let go, for example because a menu opened.
    if (!event.buttons) return onUp(event);
    const all = event.nativeEvent.getCoalescedEvents?.() ?? [];
    for (const { clientX: x, clientY: y } of all.length ? all : [event]) ink.current?.move({ x, y });
  };

  const onUp = (event: PointerEvent<HTMLDivElement>) => {
    if (drawing.current !== event.pointerId) return;
    drawing.current = null;
    ink.current?.end();
  };

  return (
    <>
      {dark && <canvas ref={glow} aria-hidden="true" className={styles.glow} />}
      {tool && (
        <div
          key={tool}
          data-tool={tool}
          className={styles.cover}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
        />
      )}
      <div className={styles.tray} data-open={tool ? '' : undefined}>
        {tool && (
          <div role="group" aria-label={labels.colors} className={styles.colors}>
            <button type="button" className={styles.color} aria-label={labels.autoColor} title={labels.autoColor} aria-pressed={color === null} onClick={() => pick(null)}>
              <span className={styles.auto} />
            </button>
            {COLORS.map(({ name, value }) => (
              <button key={value} type="button" className={styles.color} aria-label={name} title={name} aria-pressed={color === value} onClick={() => pick(value)}>
                <span style={{ background: value }} />
              </button>
            ))}
            <label className={styles.color} title={labels.anyColor} data-picked={isCustom ? '' : undefined}>
              <span className={styles.any}>{isCustom && <i style={{ background: color }} />}</span>
              <input
                type="color"
                aria-label={labels.anyColor}
                value={custom}
                onClick={() => pick(custom)}
                onChange={(event) => {
                  setCustom(event.target.value);
                  pick(event.target.value);
                }}
              />
            </label>
          </div>
        )}
        {tool && (
          <>
            <button type="button" className={styles.word} onClick={() => ink.current?.clean()}>
              {labels.cleanBoard}
            </button>
            <button
              type="button"
              className={styles.eraser}
              aria-label={labels.eraser}
              title={labels.eraser}
              aria-pressed={tool === 'erase'}
              onClick={() => setTool(tool === 'erase' ? 'draw' : 'erase')}
              onDoubleClick={() => ink.current?.clean()}
            >
              <svg aria-hidden="true" width="66" height="40" viewBox="0 0 66 40">
                <path d="M4 17 L62 15 L62.5 33 Q62 36 59 36 L7 37 Q4 37 4 34Z" fill="#59657A" />
                <path d="M4 23 L62.2 21 M4 29 L62.4 27" stroke="#3C4759" strokeWidth="1.6" />
                <path d="M6 5 Q6 3 8 3 L57 2 Q60 2 60.5 4 L62 16 L4 18Z" fill="#C9975C" />
                <path d="M8 6 L58 5" stroke="#E6BE8A" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </>
        )}
        <button
          type="button"
          className={styles.chalk}
          aria-label={tool ? labels.chalk : labels.takeChalk}
          title={tool ? labels.chalk : labels.takeChalk}
          aria-pressed={tool === 'draw'}
          onClick={() => setTool(tool === 'draw' ? null : 'draw')}
        >
          <svg aria-hidden="true" width="66" height="40" viewBox="0 0 66 40">
            {/* A little chalk dust */}
            <path className={styles.dust} d="M8 34 Q20 31 31 33.5 T58 31" fill="none" stroke="#FFFFFF" strokeOpacity=".5" strokeWidth="2.6" strokeLinecap="round" strokeDasharray="9 2.5 3 1.5" />
            <g className={styles.stick}>
              <path d="M9 21.5 L53 9 Q58 9 59.5 13 Q61 17.5 57.5 19.5 L13.5 31.5 Q9 32 7.5 28 Q6 23.5 9 21.5Z" fill={(tool && color) || '#F4F3EE'} />
              <path d="M13.5 31.5 L57.5 19.5 Q60.5 17.5 59.8 14.4 L11 28Q11.500 30.500 13.500 31.500Z" fill="#18212E" fillOpacity=".17" />
              <path d="M9 21.5 Q13.200 21.800 14.200 26 T13.500 31.500 Q9 32 7.500 28 Q6 23.500 9 21.500Z" fill="#FFFFFF" fillOpacity=".6" />
            </g>
          </svg>
        </button>
        {tool && (
          <button type="button" className={styles.word} onClick={() => setTool(null)}>
            {labels.dropChalk}
          </button>
        )}
      </div>
    </>
  );
}
