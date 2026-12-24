// A small rope simulation for the logo (Verlet integration).
// The rope is a chain of light points. The last one is the hole in the sign, and one heavy point
// below it is the middle of the sign, so the sign swings on the rope and also tilts on its own.
// All positions are in the pixels of the logo's own 184 x 118 box.

type Point = { x: number; y: number; px: number; py: number; w: number };

type Parts = { box: HTMLElement; card: HTMLElement; strands: SVGGElement };

export type Rope = {
  destroy: () => void;
};

const HOLE = { x: 94, y: 59 };
const SEGMENTS = 9;
/** From the hole to the middle of the sign. */
const SIGN = 34;
const GRAVITY = 2400;
const STEP = 1 / 120;
/** How much speed is left after each step. */
const DRAG = 0.985;
const PASSES = 24;
const MAX_SPEED = 1100;
/** The sign hangs a little crooked. */
const LEAN = -1.4;

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));

export function createRope({ box, card, strands }: Parts): Rope {
  const paths = Array.from(strands.children);
  const points: Point[] = [];
  let segment = 0;
  let frame = 0;
  let last = 0;
  let spare = 0;
  let calm = 0;
  let held: { id: number; dx: number; dy: number; startX: number; startY: number; moved: boolean } | null = null;
  let target = { x: 0, y: 0 };
  /** Where the hand was in the last moments, to know how fast it threw. */
  let trail: { x: number; y: number; time: number }[] = [];

  const sign = () => points[points.length - 1];
  const hole = () => points[points.length - 2];

  /** Hangs the rope from just above the top of the page, wherever the logo is. */
  function hang() {
    const rect = box.getBoundingClientRect();
    const scale = rect.width / box.offsetWidth || 1;
    const top = -Math.max(60, (rect.top + window.scrollY) / scale + 16);
    segment = (HOLE.y - top) / SEGMENTS;
    points.length = 0;
    for (let i = 0; i <= SEGMENTS; i++) {
      const y = top + i * segment;
      points.push({ x: HOLE.x, y, px: HOLE.x, py: y, w: i === 0 ? 0 : 1 });
    }
    const y = HOLE.y + SIGN;
    points.push({ x: HOLE.x, y, px: HOLE.x, py: y, w: 0.12 });
  }

  function toBox(event: PointerEvent) {
    const rect = box.getBoundingClientRect();
    const scale = rect.width / box.offsetWidth || 1;
    return { x: (event.clientX - rect.left) / scale, y: (event.clientY - rect.top) / scale };
  }

  function step() {
    const max = MAX_SPEED * STEP;
    for (const p of points) {
      if (!p.w) continue;
      const vx = clamp((p.x - p.px) * DRAG, max);
      const vy = clamp((p.y - p.py) * DRAG, max);
      p.px = p.x;
      p.py = p.y;
      p.x += vx;
      p.y += vy + GRAVITY * STEP * STEP;
    }

    const s = sign();
    if (held) {
      // Follow the pointer. Past its length the rope only gives a little, like a pulled rope does.
      const a = points[0];
      const length = segment * SEGMENTS + SIGN;
      const dx = target.x - a.x;
      const dy = target.y - a.y;
      const far = Math.hypot(dx, dy) || 1;
      const reach = far > length ? length + 26 * (1 - Math.exp((length - far) / 90)) : far;
      s.x += (a.x + (dx / far) * reach - s.x) * 0.35;
      s.y += (a.y + (dy / far) * reach - s.y) * 0.35;
    }

    for (let pass = 0; pass < PASSES; pass++) {
      for (let i = 0; i < points.length - 1; i++) {
        const a = points[i];
        const b = points[i + 1];
        const length = i === SEGMENTS ? SIGN : segment;
        const bw = held && b === s ? 0 : b.w;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const distance = Math.hypot(dx, dy) || 0.001;
        const pull = (distance - length) / distance / (a.w + bw || 1);
        a.x += dx * pull * a.w;
        a.y += dy * pull * a.w;
        b.x -= dx * pull * bw;
        b.y -= dy * pull * bw;
      }
    }
  }

  function draw() {
    let d = `M${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
    for (let i = 1; i < SEGMENTS; i++) {
      const a = points[i];
      const b = points[i + 1];
      const end = i === SEGMENTS - 1 ? b : { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      d += ` Q${a.x.toFixed(2)} ${a.y.toFixed(2)} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
    }
    for (const path of paths) path.setAttribute('d', d);

    const h = hole();
    const s = sign();
    const angle = (Math.atan2(h.x - s.x, s.y - h.y) * 180) / Math.PI + LEAN;
    card.style.transform = `translate(${(h.x - HOLE.x).toFixed(2)}px, ${(h.y - HOLE.y).toFixed(2)}px) rotate(${angle.toFixed(2)}deg)`;
  }

  function tick(now: number) {
    spare += Math.min((now - last) / 1000, 0.05);
    last = now;
    while (spare >= STEP) {
      step();
      spare -= STEP;
    }
    draw();

    // Stop working once it hangs still.
    const moving = points.some((p) => Math.abs(p.x - p.px) + Math.abs(p.y - p.py) > 0.02);
    calm = moving || held ? 0 : calm + 1;
    frame = calm > 40 ? 0 : requestAnimationFrame(tick);
  }

  function wake() {
    calm = 0;
    if (frame) return;
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function onDown(event: PointerEvent) {
    if (event.button !== 0) return;
    const at = toBox(event);
    const s = sign();
    held = { id: event.pointerId, dx: s.x - at.x, dy: s.y - at.y, startX: event.clientX, startY: event.clientY, moved: false };
    target = { x: s.x, y: s.y };
    trail = [];
    wake();
  }

  function onMove(event: PointerEvent) {
    if (held && event.pointerId === held.id) {
      const at = toBox(event);
      target = { x: at.x + held.dx, y: at.y + held.dy };
      trail = [...trail.filter((t) => event.timeStamp - t.time < 90), { ...target, time: event.timeStamp }];
      if (!held.moved && Math.hypot(event.clientX - held.startX, event.clientY - held.startY) > 5) {
        held.moved = true;
        card.dataset.held = '';
      }
    }
  }

  function onUp(event: PointerEvent) {
    if (!held || event.pointerId !== held.id) return;
    const from = trail[0];
    const to = trail[trail.length - 1];
    if (held.moved && from && to.time > from.time && event.timeStamp - to.time < 60) {
      const s = sign();
      const seconds = Math.max(to.time - from.time, 16) / 1000;
      s.px = s.x - clamp((to.x - from.x) / seconds, MAX_SPEED) * STEP;
      s.py = s.y - clamp((to.y - from.y) / seconds, MAX_SPEED) * STEP;
    }
    held = null;
    delete card.dataset.held;
    wake();
  }

  function onResize() {
    if (held) return;
    hang();
    draw();
    wake();
  }

  hang();
  card.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  window.addEventListener('pointercancel', onUp);
  window.addEventListener('resize', onResize);

  return {
    destroy() {
      cancelAnimationFrame(frame);
      card.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      window.removeEventListener('resize', onResize);
      delete card.dataset.held;
      card.style.transform = '';
    },
  };
}
