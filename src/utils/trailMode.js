import { useSyncExternalStore } from "react";

// Which cursor trail is on. Remembered between visits.
export const TRAIL_MODES = ["sparkles", "hearts", "bubbles", "off"];
const KEY = "portfolio-trail";
const listeners = new Set();

function load() {
  try {
    const saved = localStorage.getItem(KEY);
    return TRAIL_MODES.includes(saved) ? saved : "sparkles";
  } catch {
    return "sparkles";
  }
}

let mode = load();

export const getTrailMode = () => mode;

export function nextTrailMode() {
  mode = TRAIL_MODES[(TRAIL_MODES.indexOf(mode) + 1) % TRAIL_MODES.length];
  try {
    localStorage.setItem(KEY, mode);
  } catch {
    // Private browsing: the choice just won't be remembered.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export const useTrailMode = () => useSyncExternalStore(subscribe, getTrailMode);
