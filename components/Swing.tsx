'use client';

import { useEffect } from 'react';

const STIFFNESS = 85;
const FRICTION = 3.6;
const MAX_PUSH = 22;

/**
 * Papers with `data-swing` hang from their pin: the mouse makes them swing when it brushes past.
 * It only sets the CSS `rotate` property, so it adds to the tilt a paper already has.
 * `data-swing="2.4"` is a stronger swing, also when the mouse comes in slowly or from above.
 */
export function Swing() {
  useEffect(() => {
    const papers = new Map<HTMLElement, { angle: number; speed: number }>();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let last = 0;
    let mouseX: number | null = null;

    const tick = (now: number) => {
      let left = Math.min((now - last) / 1000, 0.05);
      last = now;
      for (; left > 0; left -= 0.008) {
        const time = Math.min(left, 0.008);
        for (const paper of papers.values()) {
          paper.speed += (-STIFFNESS * paper.angle - FRICTION * paper.speed) * time;
          paper.angle += paper.speed * time;
        }
      }
      for (const [element, { angle, speed }] of papers) {
        if (!element.isConnected || (Math.abs(angle) < 0.01 && Math.abs(speed) < 0.1)) {
          element.style.rotate = '';
          papers.delete(element);
        } else {
          element.style.rotate = `${angle.toFixed(3)}deg`;
        }
      }
      frame = papers.size ? requestAnimationFrame(tick) : 0;
    };

    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reduced.matches || !(event.target instanceof Element)) return;
      const element = event.target.closest<HTMLElement>('[data-swing]');
      if (!element || (event.relatedTarget instanceof Node && element.contains(event.relatedTarget))) return;
      const paper = papers.get(element) ?? { angle: 0, speed: 0 };
      // Pushing the bottom of a hanging paper to the right turns it to the left.
      const strength = Number(element.dataset.swing) || 1;
      const limit = MAX_PUSH * strength;
      let push = Math.max(-limit, Math.min(limit, (event.clientX - (mouseX ?? event.clientX)) * 1.6 * strength));
      if (strength > 1 && Math.abs(push) < limit * 0.6) {
        const box = element.getBoundingClientRect();
        // Without a clear direction, it's pushed away from the side where the mouse came in.
        push = (Math.sign(push) || (event.clientX < box.x + box.width / 2 ? 1 : -1)) * limit * 0.6;
      }
      paper.speed = Math.max(-limit, Math.min(limit, paper.speed - push));
      papers.set(element, paper);
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    const onMove = (event: PointerEvent) => {
      mouseX = event.clientX;
    };

    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
