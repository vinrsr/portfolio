'use client';

import { useEffect } from 'react';

const STIFFNESS = 85;
const FRICTION = 3.6;
const MAX_PUSH = 22;

/** The same spring as a formula, so the whole swing is known at the moment of the push. */
const FADE = FRICTION / 2;
const TEMPO = Math.sqrt(STIFFNESS - FADE ** 2);
/** Steps per second. The browser fills in the rest. */
const STEPS = 40;

type Swinging = { angle: number; speed: number; animation: Animation };

/** The angle and speed, `time` seconds after a push. */
function swingAt(angle: number, speed: number, time: number) {
  const side = (speed + FADE * angle) / TEMPO;
  const left = Math.exp(-FADE * time);
  const cos = Math.cos(TEMPO * time);
  const sin = Math.sin(TEMPO * time);
  const now = left * (angle * cos + side * sin);
  return { angle: now, speed: left * TEMPO * (side * cos - angle * sin) - FADE * now };
}

/**
 * Papers with `data-swing` hang from their pin: the mouse makes them swing when it brushes past.
 * The swing is one animation that the graphics card plays by itself, so the paper isn't drawn again for every frame.
 * It only animates the CSS `rotate` property, so it adds to the tilt a paper already has.
 * `data-swing="2.4"` is a stronger swing, also when the mouse comes in slowly or from above.
 */
export function Swing() {
  useEffect(() => {
    const papers = new Map<Element, Swinging>();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let mouseX: number | null = null;

    const swing = (element: HTMLElement, angle: number, speed: number) => {
      const reach = Math.hypot(angle, (speed + FADE * angle) / TEMPO);
      const seconds = Math.log(Math.max(reach, 0.02) / 0.01) / FADE;
      const count = Math.ceil(seconds * STEPS);
      const frames = Array.from({ length: count + 1 }, (_, i) => ({
        rotate: `${(i === count ? 0 : swingAt(angle, speed, (i / count) * seconds).angle).toFixed(3)}deg`,
      }));
      papers.get(element)?.animation.cancel();
      const animation = element.animate(frames, seconds * 1000);
      animation.onfinish = () => papers.delete(element);
      papers.set(element, { angle, speed, animation });
    };

    const onOver = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reduced.matches || !(event.target instanceof Element)) return;
      const element = event.target.closest<HTMLElement>('[data-swing]');
      if (!element || (event.relatedTarget instanceof Node && element.contains(event.relatedTarget))) return;
      const before = papers.get(element);
      // It's still being pinned to the board.
      if (!before && element.getAnimations().some((animation) => 'animationName' in animation && animation.playState === 'running')) return;
      const now = before ? swingAt(before.angle, before.speed, Number(before.animation.currentTime ?? 0) / 1000) : { angle: 0, speed: 0 };
      // Pushing the bottom of a hanging paper to the right turns it to the left.
      const strength = Number(element.dataset.swing) || 1;
      const limit = MAX_PUSH * strength;
      let push = Math.max(-limit, Math.min(limit, (event.clientX - (mouseX ?? event.clientX)) * 1.6 * strength));
      if (strength > 1 && Math.abs(push) < limit * 0.6) {
        const box = element.getBoundingClientRect();
        // Without a clear direction, it's pushed away from the side where the mouse came in.
        push = (Math.sign(push) || (event.clientX < box.x + box.width / 2 ? 1 : -1)) * limit * 0.6;
      }
      if (!push && !before) return;
      swing(element, now.angle, Math.max(-limit, Math.min(limit, now.speed - push)));
    };

    const onMove = (event: PointerEvent) => {
      mouseX = event.clientX;
    };

    // A note that falls off the board stops swinging, or it wouldn't turn while it falls.
    const onStart = ({ target }: AnimationEvent) => {
      if (!(target instanceof Element)) return;
      papers.get(target)?.animation.cancel();
      papers.delete(target);
    };

    document.addEventListener('pointerover', onOver);
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('animationstart', onStart);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerover', onOver);
      document.removeEventListener('animationstart', onStart);
      for (const { animation } of papers.values()) animation.cancel();
    };
  }, []);

  return null;
}
