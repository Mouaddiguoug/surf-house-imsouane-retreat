"use client";

import { useSyncExternalStore } from "react";

const MINUTE = 60_000;

function subscribe(onChange: () => void) {
  // The snapshot only changes on the minute, so most of these are no-ops.
  const id = window.setInterval(onChange, 5_000);
  return () => window.clearInterval(id);
}

/** The current minute, as a whole number of minutes since the epoch. */
const getSnapshot = () => Math.floor(Date.now() / MINUTE);
const getServerSnapshot = () => null;

/**
 * The time, to the minute, in milliseconds — or `null` while the page is
 * still the HTML that was built, possibly days ago. Anything that depends on
 * "now" renders its neutral state for `null` and fills in on hydration, so
 * a static page never ships a stale clock.
 */
export function useNow(): number | null {
  const minute = useSyncExternalStore<number | null>(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  return minute === null ? null : minute * MINUTE;
}
