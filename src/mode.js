import { useSyncExternalStore } from "react";

// "day" or "hack". The choice is saved in the browser.
const listeners = new Set();

const saved = () => {
  try {
    return localStorage.getItem("mode");
  } catch {
    return null;
  }
};

const apply = (mode) => {
  document.documentElement.dataset.mode = mode;
};

apply(saved() === "hack" ? "hack" : "day");

export function setMode(mode) {
  apply(mode);
  try {
    localStorage.setItem("mode", mode);
  } catch {
    // private windows can refuse to save
  }
  listeners.forEach((listener) => listener());
}

export function useMode() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => document.documentElement.dataset.mode,
  );
}
