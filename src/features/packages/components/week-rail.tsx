"use client";

import Image from "next/image";
import * as React from "react";

import { cn } from "@/lib/utils/cn";

export type WeekCard = {
  /** "Mon–Tue": the card's marker on the axis and its large terracotta line. */
  time: string;
  title: string;
  body: string;
  src: string;
  alt: string;
};

/**
 * Pinned wherever there is room for cards side by side and motion is
 * welcome, whatever the screen's height. Elsewhere the same markup is a
 * rail the reader swipes, snapping card by card.
 */
const PIN_QUERY = "(width >= 900px) and (prefers-reduced-motion: no-preference)";

/**
 * The week as a day-by-day rail, after a hotel's "something to do every
 * hour" section: the stage holds still while the page scrolls, and the
 * scroll is spent carrying the cards sideways along a timeline. Each day is
 * a card with its photograph in an arch, the day set large in terracotta,
 * then its title and a line. Under the cards runs the axis, ticked, with
 * each day's marker sitting on it; the marker of the day in front fills
 * terracotta, its card lifts, and the pill at the top right names it. The
 * ground drifts from a sage morning to a terracotta evening across the run.
 *
 * When the stage is taller than the screen, it sticks by its bottom edge
 * instead of its top: the page scrolls until the cards and the axis are in
 * view, holds there while they travel, then lets go.
 *
 * Without the pin (narrow screens, reduced motion) nothing
 * moves on its own: the track is a native horizontal scroller with snap,
 * and the first card counts as the one in front.
 */
export function WeekRail({
  id,
  heading,
  intro,
  entries,
  note,
  label,
}: {
  id: string;
  /** The first line plain, the second set word by word on terracotta. */
  heading: readonly [string, readonly string[]];
  intro: string;
  entries: readonly WeekCard[];
  note?: string;
  /** Names the scrollable rail for assistive tech when it is not pinned. */
  label: string;
}) {
  const section = React.useRef<HTMLElement>(null);
  const stage = React.useRef<HTMLDivElement>(null);
  const viewport = React.useRef<HTMLDivElement>(null);
  const track = React.useRef<HTMLOListElement>(null);
  const [pinned, setPinned] = React.useState(false);
  const [active, setActive] = React.useState(0);

  React.useEffect(() => {
    const query = window.matchMedia(PIN_QUERY);
    const sync = () => setPinned(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  React.useEffect(() => {
    const root = section.current;
    const box = stage.current;
    const view = viewport.current;
    const list = track.current;
    if (!root || !box || !view || !list) return;

    if (!pinned) {
      list.style.transform = "";
      root.style.removeProperty("--p");
      root.style.height = "";
      box.style.top = "";
      // The rail scrolls natively; the card nearest its left edge leads.
      const onScroll = () => {
        const cards = [...list.children] as HTMLElement[];
        const left = view.scrollLeft;
        let best = 0;
        cards.forEach((card, i) => {
          if (Math.abs(card.offsetLeft - left) < Math.abs(cards[best]!.offsetLeft - left)) best = i;
        });
        setActive(best);
      };
      view.addEventListener("scroll", onScroll, { passive: true });
      return () => view.removeEventListener("scroll", onScroll);
    }

    let distance = 0;
    let stick = 0;
    let frame = 0;
    const measure = () => {
      distance = Math.max(0, list.scrollWidth - view.clientWidth);
      // The stage is at least one screen tall; past that, it sticks with
      // its bottom on the screen's bottom, so `stick` goes negative.
      const height = box.offsetHeight;
      stick = Math.min(0, window.innerHeight - height);
      box.style.top = `${stick}px`;
      // The section is the stage plus the distance the track travels,
      // which is what the scroll buys.
      root.style.height = `${height + distance}px`;
    };
    const update = () => {
      const top = root.getBoundingClientRect().top;
      const p = distance ? Math.min(1, Math.max(0, (stick - top) / distance)) : 0;
      list.style.transform = `translate3d(${(-p * distance).toFixed(1)}px, 0, 0)`;
      root.style.setProperty("--p", p.toFixed(4));
      setActive(Math.round(p * (entries.length - 1)));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      update();
    };

    measure();
    update();
    // Fonts and photographs settling change the stage's height.
    const observer = new ResizeObserver(onResize);
    observer.observe(box);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [pinned, entries.length]);

  const [first, words] = heading;

  return (
    <section
      ref={section}
      id={id}
      aria-labelledby={`${id}-title`}
      className="week-rail relative"
      data-pinned={pinned || undefined}
    >
      <div
        ref={stage}
        className={cn(
          "flex flex-col pt-16 pb-14 min-[900px]:pt-24",
          pinned && "sticky top-0 min-h-svh justify-center overflow-hidden pt-24 pb-6",
        )}
      >
        <div className="page-wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <div>
            <h2
              id={`${id}-title`}
              className="font-display text-[clamp(2.5rem,5vw,4.75rem)] leading-[0.95] tracking-[-0.035em]"
            >
              <span className="block">{first}</span>
              <span className="mt-[0.08em] flex flex-wrap gap-[0.12em]">
                {words.map((word) => (
                  <span
                    key={word}
                    className="rounded-[0.12em] bg-house-terracotta-light px-[0.08em] pb-[0.06em]"
                  >
                    {word}
                  </span>
                ))}
              </span>
            </h2>
          </div>
          <div className="flex max-w-[26rem] flex-col items-start gap-5 min-[900px]:items-end min-[900px]:text-right">
            {/* The week's clock: the day in front. */}
            <p
              aria-hidden
              className="inline-flex h-12 items-center gap-3 rounded-full bg-house-shell px-5 font-display text-2xl tabular-nums"
            >
              <span className="size-2.5 rounded-full bg-house-terracotta" />
              <span key={active} className="week-clock-in">
                {entries[active]?.time}
              </span>
            </p>
            <p className="text-base leading-relaxed text-pretty text-house-muted">
              {intro}
            </p>
          </div>
        </div>

        <div
          ref={viewport}
          role={pinned ? undefined : "region"}
          aria-label={pinned ? undefined : label}
          tabIndex={pinned ? undefined : 0}
          className={cn(
            "week-viewport mt-8 min-[900px]:mt-7",
            !pinned && "overflow-x-auto overscroll-x-contain",
          )}
        >
          <ol ref={track} className="week-track">
            {entries.map((entry, i) => {
              const isActive = i === active;
              return (
                <li key={entry.time} className="week-item" data-active={isActive || undefined}>
                  <article className="week-card flex h-full flex-col rounded-panel border border-house-ink/10 bg-house-shell p-3.5">
                    <div className="week-arch relative bg-house-sand">
                      <Image
                        src={entry.src}
                        alt={entry.alt}
                        fill
                        sizes="(min-width: 900px) 26rem, 80vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-1 flex-col px-2.5 pt-5 pb-3">
                      <p className="font-display text-[clamp(2rem,2.8vw,2.75rem)] leading-none tracking-[-0.03em] text-house-terracotta">
                        {entry.time}
                      </p>
                      <h3 className="mt-2 font-display text-[clamp(1.5rem,2vw,1.875rem)] leading-[1.05] tracking-[-0.025em] text-balance">
                        {entry.title}
                      </h3>
                      <p className="mt-3 text-base leading-relaxed text-pretty text-house-muted">
                        {entry.body}
                      </p>
                    </div>
                  </article>

                  {/* The axis, drawn a segment per card so it runs unbroken
                      under the track; the day's marker sits on it. */}
                  <div aria-hidden className="week-axis relative mt-6 h-10">
                    <span
                      className={cn(
                        "absolute top-0 left-3.5 -translate-y-1/2 rounded-full border px-3.5 py-1 text-sm font-semibold tracking-[0.08em] uppercase tabular-nums transition-colors duration-500 motion-reduce:transition-none",
                        isActive
                          ? "border-house-terracotta bg-house-terracotta text-house-shell"
                          : "border-house-ink/25 bg-house-shell text-house-ink",
                      )}
                    >
                      {entry.time}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        {note && (
          <p className="page-wrap mt-2 text-sm leading-relaxed text-pretty text-house-muted">
            {note}
          </p>
        )}
      </div>
    </section>
  );
}
