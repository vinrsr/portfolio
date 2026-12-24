'use client';

import { useEffect, useRef } from 'react';
import { handAt, useDark } from './lightSwitch';
import styles from './Light.module.css';

/** The dark, with the light of a flashlight around the mouse, the finger, or what the keyboard is on. */
export function Light() {
  const dark = useDark();
  const night = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = night.current;
    if (!dark || !element) return;
    const shine = (x: number, y: number) => {
      element.style.setProperty('--x', `${x}px`);
      element.style.setProperty('--y', `${y}px`);
    };
    const onPointer = (event: PointerEvent) => shine(event.clientX, event.clientY);
    // Touch events keep coming while the page scrolls, pointer events don't.
    const onTouch = ({ touches: [touch] }: TouchEvent) => touch && shine(touch.clientX, touch.clientY);
    const onFocus = ({ target }: FocusEvent) => {
      if (!(target instanceof Element) || !target.matches(':focus-visible')) return;
      const box = target.getBoundingClientRect();
      shine(box.x + box.width / 2, box.y + box.height / 2);
    };
    const { x, y } = handAt();
    shine(x, y);
    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('touchstart', onTouch, { passive: true });
    window.addEventListener('touchmove', onTouch, { passive: true });
    window.addEventListener('focusin', onFocus);
    return () => {
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('touchstart', onTouch);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('focusin', onFocus);
    };
  }, [dark]);

  return <div ref={night} aria-hidden="true" className={styles.night} data-on={dark ? '' : undefined} />;
}
