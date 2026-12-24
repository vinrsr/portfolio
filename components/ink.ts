/**
 * The drawing part of Chalk.tsx. Everything with `data-ink` can be drawn on: "chalk" for the board, "pen" for light
 * papers and pictures, "white-pen" for blue papers and "gold-pen" for dark pictures. Each gets its own canvas inside it, made at the first line, so the drawing moves, turns and
 * scrolls together with its paper. Nothing is saved or sent.
 */

import { smooth, type Dot } from './smooth';

export type Tool = 'draw' | 'erase';
export type Tone = 'chalk' | keyof typeof PENS;
type Point = { x: number; y: number };

type Layer = {
  box: HTMLElement;
  /** Three corners. They show where the paper is on the screen, also when it's turned or scaled. */
  corners: HTMLElement[];
  canvas: HTMLCanvasElement;
  context: CanvasRenderingContext2D;
};

/** Keeps the canvas of a very long page small enough for a phone. */
const MAX_PIXELS = 8_000_000;
/** Sizes on the screen, in pixels. */
const CHALK_WIDTH = 8;
const PEN_WIDTH = 3;
const PENS = { pen: '#1b2333', 'white-pen': '#ffffff', 'gold-pen': '#f7c552' };

/** The color that is easy to see there, used until someone picks one. */
export const colorOf = (tone: Tone) => (tone === 'chalk' ? '#ffffff' : PENS[tone]);
const ERASER_WIDTH = 44;

/** What is under the mouse, without the cover that catches the drawing. */
function surfaceAt({ x, y }: Point) {
  for (const element of document.elementsFromPoint(x, y)) {
    const surface = element.closest<HTMLElement>('[data-ink]');
    if (surface) return surface;
  }
  return null;
}

export const toneOf = (surface: HTMLElement | null): Tone => {
  const ink = surface?.dataset.ink;
  return ink && ink in PENS ? (ink as Tone) : 'chalk';
};

export const toneAt = (point: Point) => toneOf(surfaceAt(point));

/** The rough surface of the board: the same spots stay empty every time the chalk passes. */
function grain(x: number, y: number) {
  const n = Math.sin(Math.round(x) * 12.9898 + Math.round(y) * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

/** From the screen to a layer: its place, and how many canvas pixels one screen pixel is. */
function measure({ corners, canvas }: Layer) {
  const [start, right, bottom] = corners.map((corner) => corner.getBoundingClientRect());
  const across = { x: right.x - start.x, y: right.y - start.y };
  const width = Math.hypot(across.x, across.y) || 1;
  const height = Math.hypot(bottom.x - start.x, bottom.y - start.y);
  const scale = canvas.width / width;
  const cos = across.x / width;
  const sin = across.y / width;
  const place = ({ x, y }: Point): Point => {
    const dx = x - start.x;
    const dy = y - start.y;
    return { x: (dx * cos + dy * sin) * scale, y: (dy * cos - dx * sin) * scale };
  };
  return { width, height, scale, place, start, cos, sin };
}

function createLayer(surface: HTMLElement): Layer | null {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  if (!context) return null;
  const box = document.createElement('div');
  box.setAttribute('aria-hidden', 'true');
  box.style.cssText = 'position:absolute;inset:0;z-index:2;overflow:hidden;pointer-events:none';
  // As wide as the paper. The height follows, so a drawing never gets stretched when a story opens.
  canvas.style.cssText = 'display:block;width:100%;height:auto';
  const corners = ['left:0;top:0', 'left:100%;top:0', 'left:0;top:100%'].map((place) => {
    const corner = document.createElement('span');
    corner.style.cssText = `position:absolute;${place}`;
    return corner;
  });
  box.append(canvas, ...corners);
  const layer = { box, corners, canvas, context };
  attach(layer, surface);
  const { width, height } = measure(layer);
  // Twice as many pixels as a normal screen, so lines on a turned or scaled paper stay crisp too.
  const sharpness = Math.min(2, Math.sqrt(MAX_PIXELS / (width * height)));
  canvas.width = Math.max(1, Math.round(width * sharpness));
  canvas.height = Math.max(1, Math.ceil(height * sharpness));
  return layer;
}

/** On the board the drawing is behind the papers, so it goes right after the texture. */
function attach({ box }: Layer, surface: HTMLElement) {
  if (surface.dataset.inkBoard !== undefined) {
    box.style.zIndex = 'auto';
    surface.firstElementChild?.after(box);
  } else {
    surface.append(box);
  }
}

/** The paper got longer, because a story was opened. */
function grow(layer: Layer) {
  const { canvas, context } = layer;
  const { height, scale } = measure(layer);
  const needed = Math.ceil(height * scale);
  if (needed <= canvas.height + 2) return;
  const copy = document.createElement('canvas');
  copy.width = canvas.width;
  copy.height = canvas.height;
  copy.getContext('2d')?.drawImage(canvas, 0, 0);
  canvas.height = needed;
  context.drawImage(copy, 0, 0);
}

let warm = false;
/** The first canvas of a visit takes a moment to start. Done when the chalk is picked up, so the first line isn't late. */
export function warmUp() {
  if (warm) return;
  warm = true;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  canvas.getContext('2d')?.fillRect(0, 0, 512, 512);
}

export function createInk(board: HTMLElement) {
  const layers = new Map<HTMLElement, Layer>();
  /** Drawings of the pages that are not open now. The board is one element on every page, so it's kept here too. */
  const pages = new Map<string, Map<number | 'board', Layer>>();
  let tool: Tool = 'draw';
  let last: Point | null = null;
  let middle: Point | null = null;
  let thickness = 1;
  /** The line that is being drawn, and what every layer looked like before it. */
  let line: Dot[] = [];
  const before = new Map<Layer, { copy: HTMLCanvasElement; place: string }>();
  let picked: string | null = null;
  /** Goes up with every change, so the glow knows when to paint again. */
  let version = 0;

  const layerOf = (surface: HTMLElement) => {
    let layer = layers.get(surface) ?? null;
    if (!layer) {
      layer = createLayer(surface);
      if (layer) layers.set(surface, layer);
    }
    return layer;
  };

  /** A soft curve through the middle of every two points. */
  function* curve(from: Point, bend: Point, to: Point, step: number) {
    const length = Math.hypot(bend.x - from.x, bend.y - from.y) + Math.hypot(to.x - bend.x, to.y - bend.y);
    const steps = Math.max(1, Math.ceil(length / step));
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const u = 1 - t;
      yield {
        x: u * u * from.x + 2 * u * t * bend.x + t * t * to.x,
        y: u * u * from.y + 2 * u * t * bend.y + t * t * to.y,
      };
    }
  }

  const drawChalk = ({ context }: Layer, points: Iterable<Point>, scale: number, color: string) => {
    const radius = (CHALK_WIDTH / 2) * scale;
    context.fillStyle = color;
    for (const point of points) {
      for (let i = 0; i < 13; i++) {
        const angle = Math.random() * Math.PI * 2;
        const away = Math.sqrt(Math.random());
        const x = point.x + Math.cos(angle) * away * radius;
        const y = point.y + Math.sin(angle) * away * radius;
        const spot = grain(x / scale, y / scale);
        if (spot < 0.27 + away * 0.2) continue;
        const size = (0.7 + Math.random() * 0.8) * scale;
        context.globalAlpha = 0.2 + spot * 0.5;
        context.fillRect(x, y, size, size);
      }
    }
    context.globalAlpha = 1;
  };

  const drawLine = ({ context }: Layer, from: Point, bend: Point, to: Point, width: number, color: string) => {
    context.lineCap = 'round';
    context.strokeStyle = color;
    context.lineWidth = width;
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.quadraticCurveTo(bend.x, bend.y, to.x, to.y);
    context.stroke();
  };

  const placeOf = (layer: Layer) => {
    const { start, width, sin } = measure(layer);
    return [start.x, start.y, width, sin * 100].map(Math.round).join();
  };

  const remember = (layer: Layer) => {
    if (before.has(layer)) return;
    const copy = document.createElement('canvas');
    copy.width = layer.canvas.width;
    copy.height = layer.canvas.height;
    copy.getContext('2d')?.drawImage(layer.canvas, 0, 0);
    before.set(layer, { copy, place: placeOf(layer) });
  };

  /** `known` and `measured` save looking everything up again while a finished line is redrawn: nothing moves then. */
  const stroke = (from: Point, bend: Point, to: Point, known?: HTMLElement | null, measured?: Map<Layer, ReturnType<typeof measure>>) => {
    version++;
    if (tool === 'erase') {
      for (const layer of layers.values()) {
        if (!layer.box.isConnected) continue;
        const { place, scale } = measure(layer);
        layer.context.globalCompositeOperation = 'destination-out';
        drawLine(layer, place(from), place(bend), place(to), ERASER_WIDTH * scale, '#000');
        layer.context.globalCompositeOperation = 'source-over';
      }
      return;
    }
    const surface = known === undefined ? surfaceAt(bend) : known;
    const layer = surface && layerOf(surface);
    if (!layer) return;
    remember(layer);
    const size = measured?.get(layer) ?? measure(layer);
    measured?.set(layer, size);
    const { place, scale } = size;
    const tone = toneOf(surface);
    const color = picked ?? colorOf(tone);
    if (tone === 'chalk') {
      drawChalk(layer, curve(place(from), place(bend), place(to), 1.1 * scale), scale, color);
    } else {
      drawLine(layer, place(from), place(bend), place(to), PEN_WIDTH * thickness * scale, color);
    }
  };

  /** Draws the finished line again, a little smoother. Not when the page was scrolled halfway: then it doesn't fit anymore. */
  const correct = () => {
    const still = [...before].every(([layer, { place }]) => layer.box.isConnected && placeOf(layer) === place);
    const better = still ? smooth(line) : line;
    if (better === line) return;
    for (const [{ canvas, context }, { copy }] of before) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(copy, 0, 0);
    }
    // Looks at every fourth point. Only between two different papers it looks at the points in between too.
    const surfaces: (HTMLElement | null)[] = [];
    for (let i = 0; i < better.length; i += 4) surfaces[i] = surfaceAt(better[i]);
    const surfaceOf = (i: number) => {
      if (i % 4 === 0) return surfaces[i];
      const before = surfaces[i - (i % 4)];
      const after = surfaces[i - (i % 4) + 4];
      return before === after ? before : surfaceAt(better[i]);
    };
    const measured = new Map<Layer, ReturnType<typeof measure>>();
    let from: Point = better[0];
    for (let i = 1; i < better.length; i++) {
      const bend = better[i - 1];
      const next = better[i];
      const to = i === better.length - 1 ? next : { x: (bend.x + next.x) / 2, y: (bend.y + next.y) / 2 };
      thickness = bend.width;
      stroke(from, bend, to, surfaceOf(i - 1), measured);
      from = to;
    }
  };

  return {
    start(point: Point, next: Tool, color: string | null) {
      for (const layer of layers.values()) if (layer.box.isConnected) grow(layer);
      tool = next;
      picked = color;
      thickness = 1;
      last = middle = point;
      line = [{ ...point, width: 1 }];
      before.clear();
      // A dot, also without moving.
      stroke(point, point, { x: point.x + 0.1, y: point.y });
    },
    move(point: Point) {
      if (!last || !middle || Math.hypot(point.x - last.x, point.y - last.y) < 1) return;
      const between = { x: (last.x + point.x) / 2, y: (last.y + point.y) / 2 };
      // A fast line is thinner, like with a real pen.
      const speed = Math.hypot(between.x - middle.x, between.y - middle.y);
      thickness += (Math.max(0.6, 1.15 - speed / 55) - thickness) * 0.3;
      line.push({ ...point, width: thickness });
      stroke(middle, last, between);
      last = point;
      middle = between;
    },
    end() {
      if (last && middle) {
        stroke(middle, last, last);
        if (tool === 'draw') correct();
      }
      before.clear();
      line = [];
      last = middle = null;
    },
    /** Cleans the page that is open. */
    clean() {
      version++;
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      for (const [surface, { box }] of layers) {
        if (!box.isConnected) continue;
        layers.delete(surface);
        if (calm) box.remove();
        else box.animate({ opacity: [1, 0] }, { duration: 300, fill: 'forwards' }).finished.then(() => box.remove(), () => box.remove());
      }
    },
    /** The light is off: shows every drawing on a canvas above the dark, with a glow. Gives back how to stop. */
    glow(canvas: HTMLCanvasElement) {
      const context = canvas.getContext('2d');
      if (!context) return;
      const [half, quarter, halo] = [2, 4, 4].map((small) => ({ small, copy: document.createElement('canvas') }));
      let frame = 0;
      let seen = '';
      const paint = () => {
        frame = requestAnimationFrame(paint);
        const shown = [...layers].filter(([, { box }]) => box.isConnected).map(([surface, layer]) => ({ surface, layer, at: measure(layer) }));
        const menu = document.querySelector('nav');
        const strip = menu && getComputedStyle(menu).position === 'sticky' ? menu.getBoundingClientRect().bottom + 24 : 0;
        // The size of the canvas itself: the window also counts the scrollbar.
        const { clientWidth, clientHeight } = canvas;
        const now = [version, clientWidth, clientHeight, strip, ...shown.map(({ at }) => [at.start.x, at.start.y, at.sin, at.width].map((n) => n.toFixed(2)))].join();
        if (now === seen) return;
        seen = now;
        const sharp = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(clientWidth * sharp);
        canvas.height = Math.round(clientHeight * sharp);
        const show = (list: typeof shown) => {
          for (const { layer, at } of list) {
            const size = sharp / at.scale;
            context.setTransform(at.cos * size, at.sin * size, -at.sin * size, at.cos * size, at.start.x * sharp, at.start.y * sharp);
            context.drawImage(layer.canvas, 0, 0);
          }
          context.setTransform(1, 0, 0, 1, 0, 0);
        };
        const isMenu = ({ surface }: { surface: HTMLElement }) => menu?.contains(surface) ?? false;
        // While scrolling, the strip with the menu covers what's behind it.
        show(shown.filter((item) => !isMenu(item)));
        if (strip > 0) context.clearRect(0, 0, canvas.width, strip * sharp);
        show(shown.filter(isMenu));
        // Blurred on a small copy, which is a lot less work. Older browsers can't blur here and get a smaller glow.
        for (const { small, copy } of [half, quarter, halo]) {
          copy.width = Math.ceil(clientWidth / small);
          copy.height = Math.ceil(clientHeight / small);
        }
        half.copy.getContext('2d')?.drawImage(canvas, 0, 0, half.copy.width, half.copy.height);
        quarter.copy.getContext('2d')?.drawImage(half.copy, 0, 0, quarter.copy.width, quarter.copy.height);
        const soft = halo.copy.getContext('2d');
        if (soft) {
          for (const blur of [1.2, 3]) {
            soft.filter = `blur(${blur}px)`;
            soft.drawImage(quarter.copy, 0, 0);
          }
        }
        // Behind the lines, so they keep their own color.
        context.globalCompositeOperation = 'destination-over';
        context.drawImage(halo.copy, 0, 0, canvas.width, canvas.height);
        context.globalCompositeOperation = 'source-over';
      };
      paint();
      return () => cancelAnimationFrame(frame);
    },
    /** Another page opened: its drawings come back. */
    show(page: string) {
      // The board stays in the same place on every page, so the glow wouldn't notice the change.
      version++;
      const found = [...document.querySelectorAll<HTMLElement>('main [data-ink]')];
      for (const [key, layer] of pages.get(page) ?? []) {
        const surface = key === 'board' ? board : found[key];
        if (!surface) continue;
        attach(layer, surface);
        layers.set(surface, layer);
      }
      pages.delete(page);
      const onPage = new Map(found.map((surface, i) => [surface, i]));
      return () => {
        const kept = new Map<number | 'board', Layer>();
        for (const [surface, layer] of layers) {
          const key = surface === board ? 'board' : onPage.get(surface);
          if (key !== undefined) {
            kept.set(key, layer);
            layer.box.remove();
            layers.delete(surface);
          } else if (!surface.isConnected) {
            layers.delete(surface);
          }
        }
        pages.set(page, kept);
      };
    },
  };
}

export type Ink = ReturnType<typeof createInk>;
