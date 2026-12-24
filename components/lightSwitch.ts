import { useSyncExternalStore } from 'react';

/** The light above the board: on or off. Pulling the logo switches it. A refresh always starts with the light on. */
type Point = { x: number; y: number };

let dark = false;
let hand: Point = { x: 0, y: 0 };
const listeners = new Set<() => void>();

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** `at` is where the hand is on the screen: the flashlight starts there. */
export function switchLight(at: Point) {
  dark = !dark;
  hand = at;
  for (const listener of listeners) listener();
}

export const handAt = () => hand;

export const useDark = () =>
  useSyncExternalStore(
    subscribe,
    () => dark,
    () => false,
  );
