/** One point of a line, with the width of the line there. */
export type Dot = { x: number; y: number; width: number };

/** A turn sharper than this (in radians) was meant as a corner. */
const CORNER = 1.2;
/** How far to look to both sides for a corner, in pixels. */
const LOOK = 9;

const between = (a: Dot, b: Dot, t: number): Dot => ({
  x: a.x + (b.x - a.x) * t,
  y: a.y + (b.y - a.y) * t,
  width: a.width + (b.width - a.width) * t,
});

const distance = (a: Dot, b: Dot) => Math.hypot(b.x - a.x, b.y - a.y);

/** The same line, with all points equally far from each other. */
function space(dots: Dot[], step: number) {
  const even = [dots[0]];
  let left = step;
  for (let i = 1; i < dots.length; i++) {
    let a = dots[i - 1];
    const b = dots[i];
    let length = distance(a, b);
    while (length >= left) {
      a = between(a, b, left / length);
      even.push(a);
      length = distance(a, b);
      left = step;
    }
    left -= length;
  }
  even.push(dots[dots.length - 1]);
  return even;
}

/** Every point moves to the average of its neighbours. The two ends stay where they are. */
function average(dots: Dot[], reach: number) {
  const size = Math.ceil(reach * 2.5);
  const weights = Array.from({ length: size + 1 }, (_, i) => Math.exp(-(i * i) / (2 * reach * reach)));
  const end = dots.length - 1;
  // Past an end the line goes on, turned around, so it doesn't get shorter.
  const at = (i: number): Dot => {
    const inside = dots[Math.max(0, Math.min(end, i < 0 ? -i : i > end ? 2 * end - i : i))];
    if (i >= 0 && i <= end) return inside;
    const edge = dots[i < 0 ? 0 : end];
    return { x: 2 * edge.x - inside.x, y: 2 * edge.y - inside.y, width: inside.width };
  };
  return dots.map((_, i) => {
    let x = 0;
    let y = 0;
    let width = 0;
    let total = 0;
    for (let k = -size; k <= size; k++) {
      const weight = weights[Math.abs(k)];
      const dot = at(i + k);
      x += dot.x * weight;
      y += dot.y * weight;
      width += dot.width * weight;
      total += weight;
    }
    return { x: x / total, y: y / total, width: width / total };
  });
}

function corners(dots: Dot[], look: number) {
  const turns = dots.map((dot, i) => {
    const a = dots[i - look];
    const b = dots[i + look];
    if (!a || !b) return 0;
    const turn = Math.atan2(b.y - dot.y, b.x - dot.x) - Math.atan2(dot.y - a.y, dot.x - a.x);
    return Math.abs(Math.atan2(Math.sin(turn), Math.cos(turn)));
  });
  const found: number[] = [];
  turns.forEach((turn, i) => {
    if (turn < CORNER || i - (found[found.length - 1] ?? -look) < look) return;
    if (turn >= Math.max(...turns.slice(Math.max(0, i - look), i + look + 1))) found.push(i);
  });
  return found;
}

/**
 * Corrects a hand-drawn line a little: the shaking of the hand and the mouse goes away, the shape stays. An almost
 * straight line gets more of it than small letters, and corners stay sharp.
 */
export function smooth(drawn: Dot[]): Dot[] {
  const length = drawn.reduce((sum, dot, i) => sum + (i ? distance(drawn[i - 1], dot) : 0), 0);
  if (drawn.length < 3 || length < 12) return drawn;
  const step = Math.max(3, length / 1500);
  const dots = space(drawn, step);
  const cuts = [0, ...corners(dots, Math.max(1, Math.round(LOOK / step))), dots.length - 1];
  const result = [dots[0]];
  for (let i = 1; i < cuts.length; i++) {
    const part = dots.slice(cuts[i - 1], cuts[i] + 1);
    if (part.length < 2) continue;
    const size = (part.length - 1) * step;
    const straight = distance(part[0], part[part.length - 1]) / size;
    const reach = Math.min(size / 8, 6 + 14 * straight ** 4) / step;
    if (reach < 0.4) {
      result.push(...part.slice(1));
      continue;
    }
    const once = average(part, reach);
    const twice = average(once, reach);
    // Averaging makes curves smaller. Adding back what the second time took away keeps their size.
    result.push(...once.slice(1).map((dot, k) => ({ x: 2 * dot.x - twice[k + 1].x, y: 2 * dot.y - twice[k + 1].y, width: dot.width })));
  }
  return result;
}
