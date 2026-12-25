"use client";

import { useSyncExternalStore } from "react";

import { SEASON_CHANGED } from "./window";

function subscribe(listener: () => void) {
  window.addEventListener(SEASON_CHANGED, listener);
  return () => window.removeEventListener(SEASON_CHANGED, listener);
}

/** True while the Christmas theme is on. Most styling is plain CSS; use this only where CSS can't reach (charts, canvas). */
export function useChristmas() {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dataset.season === "christmas",
    () => false
  );
}
