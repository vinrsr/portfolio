// A small rope simulation for the logo (Verlet integration).
// The rope is a chain of light points. The last one is the hole in the sign, and one heavy point
// below it is the middle of the sign, so the sign swings on the rope and also tilts on its own.
// A pull down switches the light. A much harder pull breaks the rope: the sign falls as a stiff board,
// lies there for a moment, and is tied to the rope and pulled up again. The knot stays.
// All positions are in the pixels of the logo's own 184 x 118 box.

type Point = { x: number; y: number; px: number; py: number; w: number };

type Parts = {
  box: HTMLElement;
  card: HTMLElement;
  strands: SVGGElement;
  /** One for every place where the rope can break. */
  knots: SVGGElement;
  /** The loose threads where it breaks. */
  threads: SVGPathElement;
  /** The sign was pulled down and let go. Gets the place of the hand on the screen. */
  onPull: (at: { x: number; y: number }) => void;
};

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

/** How far the hand goes past the end of the rope to switch the light, and to break the rope. */
const SWITCH_AT = 26;
const BREAK_AT = 300;
/** How much longer a pulled rope can get. */
const GIVE = 58;
/** The rope breaks at another point every time. Three knots is the most it gets. */
const BREAKS = [5, 7, 4];

/** The fallen sign: half its size, the hole seen from its middle, and how hard it is to turn. */
const HALF = { x: 90, y: 32 };
const TO_HOLE = { x: 2, y: -21 };
const INERTIA = (184 ** 2 + 68 ** 2) / 12;

/** Seconds: lying still, the rope coming down, the sign going up. */
const REST = 0.5;
const REACH = 0.5;
const LIFT = 1.15;

const clamp = (value: number, limit: number) => Math.max(-limit, Math.min(limit, value));
const smooth = (t: number) => (t >= 1 ? 1 : t * t * (3 - 2 * t));
const point = (x: number, y: number, w = 1): Point => ({ x, y, px: x, py: y, w });
const turn = ({ x, y }: { x: number; y: number }, angle: number) => ({
  x: x * Math.cos(angle) - y * Math.sin(angle),
  y: x * Math.sin(angle) + y * Math.cos(angle),
});

export function createRope({ box, card, strands, knots, threads, onPull }: Parts): Rope {
  const paths = Array.from(strands.children) as SVGPathElement[];
  const widths = paths.map((path) => Number(path.getAttribute('stroke-width')));
  const still = paths.map((path) => path.getAttribute('d') ?? '');
  let points: Point[] = [];
  let segment = 0;
  let frame = 0;
  let last = 0;
  let spare = 0;
  let calm = 0;
  let held: { id: number; dx: number; dy: number; startX: number; startY: number; moved: boolean } | null = null;
  let target = { x: 0, y: 0 };
  /** Where the hand was in the last moments, to know how fast it threw. */
  let trail: { x: number; y: number; time: number }[] = [];
  /** How much the rope is stretched now, and how close it is to breaking (1). */
  let stretch = 0;
  let strain = 0;

  /** "whole" is the normal rope. After a break the others follow each other. */
  let state: 'whole' | 'falling' | 'reaching' | 'lifting' = 'whole';
  let time = 0;
  let breaks = 0;
  /** The point where it broke. */
  let cut = BREAKS[0];
  /** The part of the rope that stays up after a break. */
  let stub: Point[] = [];
  let reachFrom = { x: 0, y: 0 };
  /** The length of each piece above the knot, while the sign is pulled up. */
  let upper = 0;
  let upperFrom = 0;
  let body = { x: 0, y: 0, angle: 0, vx: 0, vy: 0, spin: 0, still: 0 };
  let ground = { floor: 0, left: 0, right: 0 };
  let windowWidth = window.innerWidth;

  const sign = () => points[points.length - 1];
  const hole = () => points[SEGMENTS];

  /** Hangs the rope from just above the top of the page, wherever the logo is. */
  function hang() {
    const rect = box.getBoundingClientRect();
    const scale = rect.width / box.offsetWidth || 1;
    const top = -Math.max(60, (rect.top + window.scrollY) / scale + 16);
    segment = (HOLE.y - top) / SEGMENTS;
    points = Array.from({ length: SEGMENTS + 1 }, (_, i) => point(HOLE.x, top + i * segment, i === 0 ? 0 : 1));
    points.push(point(HOLE.x, HOLE.y + SIGN, 0.12));
    stub = [];
    stretch = strain = 0;
    settle();
  }

  function settle() {
    state = 'whole';
    delete box.dataset.loose;
  }

  function toBox(x: number, y: number) {
    const rect = box.getBoundingClientRect();
    const scale = rect.width / box.offsetWidth || 1;
    return { x: (x - rect.left) / scale, y: (y - rect.top) / scale };
  }

  /** Every point keeps its speed and falls a bit. */
  function fall(chain: Point[]) {
    const max = MAX_SPEED * STEP;
    for (const p of chain) {
      if (!p.w) continue;
      const vx = clamp((p.x - p.px) * DRAG, max);
      const vy = clamp((p.y - p.py) * DRAG, max);
      p.px = p.x;
      p.py = p.y;
      p.x += vx;
      p.y += vy + GRAVITY * STEP * STEP;
    }
  }

  /** Puts the points back at the right distance from each other. */
  function tighten(chain: Point[], lengthOf: (i: number) => number) {
    for (let pass = 0; pass < PASSES; pass++) {
      for (let i = 0; i < chain.length - 1; i++) {
        const a = chain[i];
        const b = chain[i + 1];
        const bw = held && b === sign() ? 0 : b.w;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const distance = Math.hypot(dx, dy) || 0.001;
        const pull = (distance - lengthOf(i)) / distance / (a.w + bw || 1);
        a.x += dx * pull * a.w;
        a.y += dy * pull * a.w;
        b.x -= dx * pull * bw;
        b.y -= dy * pull * bw;
      }
    }
  }

  /** How far the hand is past the end of the rope. */
  function pulled() {
    const a = points[0];
    return Math.hypot(target.x - a.x, target.y - a.y) - (segment * SEGMENTS + SIGN);
  }

  function stepWhole() {
    fall(points);
    if (held) {
      // Follow the pointer. Past its length the rope only gives a little, like a pulled rope does.
      const a = points[0];
      const s = sign();
      const length = segment * SEGMENTS + SIGN;
      const dx = target.x - a.x;
      const dy = target.y - a.y;
      const far = Math.hypot(dx, dy) || 1;
      const over = Math.max(0, far - length);
      const reach = Math.min(far, length) + GIVE * (1 - Math.exp(-over / 150));
      strain = Math.min(1, over / BREAK_AT);
      // Just before it breaks, it trembles.
      const shake = Math.max(0, strain - 0.55) * 5;
      s.x += (a.x + (dx / far) * reach - s.x) * 0.35 + (Math.random() - 0.5) * shake;
      s.y += (a.y + (dy / far) * reach - s.y) * 0.35 + (Math.random() - 0.5) * shake;
      stretch = Math.max(0, Math.hypot(s.x - a.x, s.y - a.y) - length) / (segment * SEGMENTS);
    } else {
      stretch *= 0.86;
      strain *= 0.86;
    }
    tighten(points, (i) => (i === SEGMENTS ? SIGN : segment * (1 + stretch)));
  }

  function snap() {
    const h = hole();
    const s = sign();
    const angle = Math.atan2(h.x - s.x, s.y - h.y) + (LEAN * Math.PI) / 180;
    const middle = turn(TO_HOLE, angle);
    cut = BREAKS[breaks % BREAKS.length];
    // The knot that was here is gone. A new one comes when it's tied again.
    knots.children[breaks % BREAKS.length].setAttribute('display', 'none');
    body = {
      x: h.x - middle.x,
      y: h.y - middle.y,
      angle,
      vx: clamp((s.x - s.px) / STEP, 260),
      vy: 60,
      spin: (target.x < s.x ? -1 : 1) * (1.6 + Math.random() * 1.6),
      still: 0,
    };
    // The end that stays up jumps back.
    stub = points.slice(0, cut + 1).map((p) => ({ ...p }));
    const end = stub[cut];
    end.py = end.y + 700 * STEP;
    end.px = end.x + (Math.random() - 0.5) * 500 * STEP;

    // It lands on the bottom of the board, or of the window when the board goes on below it.
    const board = box.closest('[data-ink-board]')?.getBoundingClientRect();
    const frameSize = 14;
    const bottom = Math.min(window.innerHeight, (board?.bottom ?? Infinity) - frameSize);
    ground = {
      floor: Math.max(toBox(0, bottom).y, HOLE.y + 60),
      left: toBox((board?.left ?? 0) + frameSize, 0).x,
      right: toBox((board?.right ?? window.innerWidth) - frameSize, 0).x,
    };
    held = null;
    delete card.dataset.held;
    box.dataset.loose = '';
    state = 'falling';
    time = 0;
    stretch = strain = 0;
  }

  /** The sign falls, lands on a corner, bounces and lies down. */
  function stepBody() {
    const b = body;
    b.vy = Math.min(b.vy + GRAVITY * STEP, 2600);
    b.x += b.vx * STEP;
    b.y += b.vy * STEP;
    b.angle += b.spin * STEP;
    let deep = 0;
    let aside = 0;
    for (const [sx, sy] of [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ]) {
      const r = turn({ x: HALF.x * sx, y: HALF.y * sy }, b.angle);
      deep = Math.max(deep, b.y + r.y - ground.floor);
      if (b.x + r.x < ground.left) aside = Math.max(aside, ground.left - b.x - r.x);
      if (b.x + r.x > ground.right) aside = Math.min(aside, ground.right - b.x - r.x);
      const speed = b.vy + b.spin * r.x;
      if (b.y + r.y <= ground.floor || speed <= 0) continue;
      const push = (-(1 + (speed > 130 ? 0.42 : 0)) * speed) / (1 + r.x ** 2 / INERTIA);
      b.vy += push;
      b.spin += (r.x * push) / INERTIA;
      const slide = b.vx - b.spin * r.y;
      const grip = clamp(-slide / (1 + r.y ** 2 / INERTIA), Math.abs(push) * 0.4);
      b.vx += grip;
      b.spin -= (r.y * grip) / INERTIA;
    }
    b.y -= deep;
    // It never stays standing on its short side.
    if (deep > 0 && Math.abs(Math.sin(b.angle)) > 0.4) b.spin -= Math.sign(Math.sin(2 * b.angle)) * 30 * STEP;
    // The sides of the frame
    b.x += aside;
    if (aside * b.vx < 0) b.vx *= -0.4;
    b.still = Math.abs(b.vx) + Math.abs(b.vy) + Math.abs(b.spin) * 60 < 45 ? b.still + STEP : 0;
  }

  /** The piece of rope on the sign follows it, and lies on the ground too. */
  function stepTail() {
    const tail = points.slice(cut, SEGMENTS + 1);
    fall(tail);
    const h = hole();
    const at = turn(TO_HOLE, body.angle);
    h.x = h.px = body.x + at.x;
    h.y = h.py = body.y + at.y;
    h.w = 0;
    tighten(tail, () => segment);
    land(tail);
  }

  function land(chain: Point[]) {
    for (const p of chain) {
      if (!p.w || p.y < ground.floor - 3) continue;
      p.y = ground.floor - 3;
      p.px += (p.x - p.px) * 0.4;
    }
  }

  function stepLoose() {
    time += STEP;
    if (state === 'falling') {
      stepBody();
      stepTail();
      fall(stub);
      tighten(stub, () => segment);
      if (body.still > REST || time > 3) {
        state = 'reaching';
        time = 0;
        reachFrom = { x: stub[cut].x, y: stub[cut].y };
        stub[cut].w = 0;
      }
    } else if (state === 'reaching') {
      // The rope comes down to the loose end.
      stepTail();
      const t = smooth(time / REACH);
      const end = stub[cut];
      const to = points[cut];
      end.x = end.px = reachFrom.x + (to.x - reachFrom.x) * t;
      end.y = end.py = reachFrom.y + (to.y - reachFrom.y) * t;
      const length = Math.max(segment, Math.hypot(end.x - stub[0].x, end.y - stub[0].y) / cut);
      fall(stub);
      tighten(stub, () => length);
      if (time < REACH) return;
      tie(length);
    } else {
      // The sign goes up, back to its place. From here it's a rope with a sign again.
      upper = upperFrom + (segment - upperFrom) * smooth(time / LIFT);
      fall(points);
      tighten(points, (i) => (i === SEGMENTS ? SIGN : i < cut ? upper : segment));
      land(points.slice(1, -1));
      // Turning over on its way up, it stays above the ground.
      const h = hole();
      const s = sign();
      const angle = Math.atan2(h.x - s.x, s.y - h.y);
      const middle = h.y - turn(TO_HOLE, angle).y;
      const low = middle + Math.abs(HALF.x * Math.sin(angle)) + Math.abs(HALF.y * Math.cos(angle)) - ground.floor;
      if (low > 0) {
        h.y -= low;
        s.y -= low;
      }
      if (time >= LIFT) settle();
    }
  }

  function tie(length: number) {
    for (let i = 0; i < cut; i++) points[i] = stub[i];
    stub = [];
    points[cut].w = 1;
    const h = hole();
    h.w = 1;
    const below = turn({ x: 0, y: SIGN }, body.angle - (LEAN * Math.PI) / 180);
    points[SEGMENTS + 1] = point(h.x + below.x, h.y + below.y, 0.12);
    knots.children[breaks % BREAKS.length].removeAttribute('display');
    breaks++;
    upper = upperFrom = length;
    state = 'lifting';
    time = 0;
  }

  function line(chain: Point[]) {
    let d = `M${chain[0].x.toFixed(2)} ${chain[0].y.toFixed(2)}`;
    if (chain.length === 2) return `${d} L${chain[1].x.toFixed(2)} ${chain[1].y.toFixed(2)}`;
    for (let i = 1; i < chain.length - 1; i++) {
      const a = chain[i];
      const b = chain[i + 1];
      const end = i === chain.length - 2 ? b : { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      d += ` Q${a.x.toFixed(2)} ${a.y.toFixed(2)} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
    }
    return d;
  }

  /** A few threads that stick out of a broken end. */
  function fringe(end: Point, before: Point, length: number) {
    const angle = Math.atan2(end.y - before.y, end.x - before.x);
    return [-0.6, -0.15, 0.25, 0.7]
      .map((side, i) => {
        const out = length * (i % 2 ? 1 : 0.75);
        return `M${end.x.toFixed(1)} ${end.y.toFixed(1)}l${(Math.cos(angle + side) * out).toFixed(1)} ${(Math.sin(angle + side) * out).toFixed(1)}`;
      })
      .join('');
  }

  function draw() {
    const broken = stub.length > 0;
    const d = broken ? `${line(stub)} ${line(points.slice(cut, SEGMENTS + 1))}` : line(points.slice(0, SEGMENTS + 1));
    paths.forEach((path, i) => {
      path.setAttribute('d', d);
      // A pulled rope gets thinner.
      path.setAttribute('stroke-width', (widths[i] * (1 - strain * 0.32)).toFixed(2));
    });

    // The first threads break before the rope does.
    const weak = points[BREAKS[breaks % BREAKS.length]];
    let loose = '';
    if (broken) loose = fringe(stub[cut], stub[cut - 1], 9) + fringe(points[cut], points[cut + 1], 9);
    else if (strain > 0.5) loose = fringe(weak, points[0], strain * 11) + fringe(weak, hole(), strain * 11);
    threads.setAttribute('d', loose);

    BREAKS.forEach((at, i) => {
      if (knots.children[i].hasAttribute('display')) return;
      const chain = broken && at < cut ? stub : points;
      const p = chain[at];
      const q = chain[at - 1] ?? p;
      const angle = (Math.atan2(q.x - p.x, p.y - q.y) * 180) / Math.PI;
      knots.children[i].setAttribute('transform', `translate(${p.x.toFixed(2)} ${p.y.toFixed(2)}) rotate(${angle.toFixed(1)})`);
    });

    const h = hole();
    const s = sign();
    const angle = broken ? (body.angle * 180) / Math.PI : (Math.atan2(h.x - s.x, s.y - h.y) * 180) / Math.PI + LEAN;
    card.style.transform = `translate(${(h.x - HOLE.x).toFixed(2)}px, ${(h.y - HOLE.y).toFixed(2)}px) rotate(${angle.toFixed(2)}deg)`;
  }

  function tick(now: number) {
    spare += Math.min((now - last) / 1000, 0.05);
    last = now;
    while (spare >= STEP) {
      if (state === 'whole') stepWhole();
      else stepLoose();
      spare -= STEP;
    }
    draw();

    // Stop working once it hangs still.
    const moving = state !== 'whole' || points.some((p) => Math.abs(p.x - p.px) + Math.abs(p.y - p.py) > 0.02);
    calm = moving || held ? 0 : calm + 1;
    frame = calm > 40 ? 0 : requestAnimationFrame(tick);
    if (!frame) delete box.dataset.moving;
  }

  function wake() {
    calm = 0;
    if (frame) return;
    box.dataset.moving = '';
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }

  function onDown(event: PointerEvent) {
    if (event.button !== 0 || held || state !== 'whole') return;
    const at = toBox(event.clientX, event.clientY);
    const s = sign();
    held = { id: event.pointerId, dx: s.x - at.x, dy: s.y - at.y, startX: event.clientX, startY: event.clientY, moved: false };
    target = { x: s.x, y: s.y };
    trail = [];
    wake();
  }

  function onMove(event: PointerEvent) {
    if (!held || event.pointerId !== held.id) return;
    // The browser didn't tell that the button was let go, for example because a menu opened.
    if (!event.buttons) return onUp(event);
    const at = toBox(event.clientX, event.clientY);
    target = { x: at.x + held.dx, y: at.y + held.dy };
    trail = [...trail.filter((t) => event.timeStamp - t.time < 90), { ...target, time: event.timeStamp }];
    if (!held.moved && Math.hypot(event.clientX - held.startX, event.clientY - held.startY) > 5) {
      held.moved = true;
      card.dataset.held = '';
    }
    if (pulled() > BREAK_AT) snap();
  }

  function onUp(event: PointerEvent) {
    if (!held || event.pointerId !== held.id) return;
    const from = trail[0];
    const to = trail[trail.length - 1];
    const over = pulled();
    const down = target.y - points[0].y;
    if (event.type === 'pointerup' && over > SWITCH_AT && Math.abs(target.x - points[0].x) < down * 0.6) {
      onPull({ x: event.clientX, y: event.clientY });
    } else if (held.moved && from && to.time > from.time && event.timeStamp - to.time < 60) {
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
    // The address bar of a phone changes only the height. That shouldn't stop a fall.
    const sameWidth = window.innerWidth === windowWidth;
    windowWidth = window.innerWidth;
    if (held || (state !== 'whole' && sameWidth)) return;
    // Broken: it hangs again at once, with its knot.
    if (stub.length) knots.children[breaks++ % BREAKS.length].removeAttribute('display');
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
      delete box.dataset.loose;
      delete box.dataset.moving;
      card.style.transform = '';
      threads.setAttribute('d', '');
      for (const knot of knots.children) knot.setAttribute('display', 'none');
      paths.forEach((path, i) => {
        path.setAttribute('d', still[i]);
        path.setAttribute('stroke-width', String(widths[i]));
      });
    },
  };
}
