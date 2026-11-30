"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import * as React from "react";

import { cn } from "@/lib/utils/cn";

/**
 * When the rail is pinned and driven by the page's scroll (rooms-track in
 * globals.css). Must match the media query there.
 */
const SCROLL_DRIVEN =
  "(width >= 64rem) and (height >= 40rem) and (prefers-reduced-motion: no-preference)";

function scrollDriven() {
  return (
    CSS.supports("animation-timeline: view()") &&
    window.matchMedia(SCROLL_DRIVEN).matches
  );
}

/**
 * The page position at which `progress` (0–1) of the rail's travel is done:
 * the track's own top plus that share of its pinned length.
 */
function pagePositionFor(track: HTMLElement, progress: number) {
  const top = track.getBoundingClientRect().top + window.scrollY;
  const travel = track.offsetHeight - window.innerHeight;
  return top + Math.min(1, Math.max(0, progress)) * travel;
}

/**
 * Previous and next for a horizontal rail, for a mouse with no sideways
 * scroll. The rail scrolls natively (touch, trackpad, keyboard once
 * focused); these only step it a card at a time and grey out at the ends.
 */
export function RailControls({
  railId,
  labels,
  className,
}: {
  railId: string;
  labels: { previous: string; next: string };
  className?: string;
}) {
  const [ends, setEnds] = React.useState({ start: true, end: false });

  // Keyboard: a card that takes focus while the rail is pinned may sit off
  // to the right, where no scrolling of the rail can reach it. Move the page
  // to where that card has slid into view instead.
  React.useEffect(() => {
    const rail = document.getElementById(railId);
    const track = rail?.closest<HTMLElement>(".rooms-track");
    if (!rail || !track) return;
    const onFocus = (event: FocusEvent) => {
      if (!scrollDriven()) return;
      const cards = [...rail.querySelectorAll("li")];
      const index = cards.findIndex((li) => li.contains(event.target as Node));
      if (index < 0) return;
      window.scrollTo({
        top: pagePositionFor(track, index / Math.max(1, cards.length - 1)),
        behavior: "instant",
      });
    };
    rail.addEventListener("focusin", onFocus);
    return () => rail.removeEventListener("focusin", onFocus);
  }, [railId]);

  React.useEffect(() => {
    const rail = document.getElementById(railId);
    if (!rail) return;
    const sync = () =>
      setEnds({
        start: rail.scrollLeft < 8,
        end: rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8,
      });
    sync();
    rail.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      rail.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [railId]);

  function step(direction: 1 | -1) {
    const rail = document.getElementById(railId);
    const card = rail?.querySelector("li");
    if (!rail || !card) return;
    const gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;
    rail.scrollBy({
      left: direction * (card.getBoundingClientRect().width + gap),
      behavior: smooth ? "smooth" : "auto",
    });
  }

  const button =
    "inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-house-ink transition-colors duration-200 hover:bg-house-ink hover:text-house-shell disabled:pointer-events-none disabled:opacity-30 motion-reduce:transition-none";

  return (
    <div className={cn("flex gap-2", className)}>
      <button
        type="button"
        aria-controls={railId}
        aria-label={labels.previous}
        disabled={ends.start}
        onClick={() => step(-1)}
        className={button}
      >
        <ArrowLeft aria-hidden className="size-5" />
      </button>
      <button
        type="button"
        aria-controls={railId}
        aria-label={labels.next}
        disabled={ends.end}
        onClick={() => step(1)}
        className={button}
      >
        <ArrowRight aria-hidden className="size-5" />
      </button>
    </div>
  );
}
