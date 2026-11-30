"use client";

import * as React from "react";

const PILL = ":is(a, button):has(> .pill-disc)";
/** A mouse or trackpad, and a reader who has not asked for less motion. */
const CAN_FOLLOW =
  "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
/** How far the pill leans toward the pointer, in pixels, at its very edge. */
const PULL = { x: 10, y: 6 };

/**
 * The pills lean toward the pointer.
 *
 * One listener on the document, not one per button, so any pill on any page
 * (including ones rendered later) follows without wiring. It only writes a
 * `transform`; the easing that turns that into a soft follow lives in
 * globals.css ("Pill hover"). Renders nothing.
 */
export function MagneticPills() {
  React.useEffect(() => {
    const query = window.matchMedia(CAN_FOLLOW);
    let active: HTMLElement | null = null;
    let frame = 0;

    const release = () => {
      if (active) active.style.transform = "";
      active = null;
    };

    const move = (event: PointerEvent) => {
      if (!query.matches) return release();
      const pill = (event.target as Element | null)?.closest?.<HTMLElement>(
        PILL,
      );
      if (pill !== active) release();
      if (!pill) return;
      active = pill;
      const box = pill.getBoundingClientRect();
      const x = (event.clientX - (box.left + box.width / 2)) / (box.width / 2);
      const y = (event.clientY - (box.top + box.height / 2)) / (box.height / 2);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        pill.style.transform = `translate(${(x * PULL.x).toFixed(1)}px, ${(y * PULL.y).toFixed(1)}px)`;
      });
    };

    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget) release();
    };

    document.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerout", leave, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      release();
      document.removeEventListener("pointermove", move);
      document.removeEventListener("pointerout", leave);
    };
  }, []);

  return null;
}
