"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import * as React from "react";

import { PLATFORMS, type Review } from "@/features/reviews/data/reviews";
import { cn } from "@/lib/utils/cn";

type ReviewStageProps = {
  reviews: Review[];
  labels: {
    region: string;
    previous: string;
    next: string;
    from: string;
    newTab: string;
  };
};

/** The review's own score as five marks, from its platform's scale. */
function marks(review: Review) {
  return Math.round((review.score / review.outOf) * 5);
}

/**
 * The guests' words, one at a time and set large.
 *
 * Every quote is rendered into the same grid cell and only the current one
 * is shown, so the stage is as tall as the longest quote and nothing below
 * it jumps when the reader steps through. The others are `inert` and hidden
 * from assistive tech; the current one is announced politely on change.
 *
 * The quotes are verbatim and in the language they were written in, so
 * `lang` stays on each one rather than following the page. Arrow keys step
 * through while the stage has focus.
 */
export function ReviewStage({ reviews, labels }: ReviewStageProps) {
  const [index, setIndex] = React.useState(0);
  const count = reviews.length;
  const go = (step: 1 | -1) => setIndex((i) => (i + step + count) % count);
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={labels.region}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight") go(1);
        if (event.key === "ArrowLeft") go(-1);
      }}
      className="rounded-panel focus-visible:outline-offset-8"
    >
      <div className="grid" aria-live="polite">
        {reviews.map((review, i) => {
          const platform = PLATFORMS.find((p) => p.name === review.platform);
          const active = i === index;
          return (
            <figure
              key={review.name + review.quote.slice(0, 16)}
              aria-hidden={!active}
              inert={!active}
              className={cn(
                "col-start-1 row-start-1 flex flex-col",
                active ? "review-in" : "invisible",
              )}
            >
              <span
                aria-hidden
                className="flex gap-1.5"
                title={`${review.score}/${review.outOf}`}
              >
                {Array.from({ length: 5 }, (_, n) => (
                  <span
                    key={n}
                    className={cn(
                      "size-4 rounded-full",
                      n < marks(review)
                        ? "bg-house-terracotta"
                        : "border border-house-terracotta",
                    )}
                  />
                ))}
              </span>
              <blockquote
                lang="en"
                className="mt-7 font-display text-[clamp(1.75rem,3.4vw,3.25rem)] leading-[1.1] tracking-[-0.025em] text-pretty"
              >
                “{review.quote}”
              </blockquote>
              <figcaption className="mt-auto pt-9">
                <span className="text-lg">
                  <span className="font-semibold">{review.name}</span>
                  {review.origin && (
                    <span className="ml-3 text-house-muted">{review.origin}</span>
                  )}
                </span>
                <span className="mt-2 block text-xs font-semibold tracking-[0.14em] text-house-muted uppercase">
                  {review.score} / {review.outOf} {labels.from}{" "}
                  {platform ? (
                    <a
                      href={platform.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-house-ink underline underline-offset-4 hover:no-underline"
                    >
                      {review.platform}
                      <span className="sr-only"> {labels.newTab}</span>
                    </a>
                  ) : (
                    review.platform
                  )}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="mt-12 flex items-center gap-6">
        {/* A thin rule that fills as the reader steps through. */}
        <span aria-hidden className="relative h-px flex-1 bg-border">
          <span
            className="absolute inset-y-0 left-0 -my-px h-[3px] rounded-full bg-house-terracotta transition-[width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
            style={{ width: `${((index + 1) / count) * 100}%` }}
          />
        </span>
        <span className="text-sm tabular-nums">
          <span className="font-semibold">{pad(index + 1)}</span>
          <span className="text-house-muted"> / {pad(count)}</span>
        </span>
        <span className="flex gap-2">
          {(
            [
              [-1, labels.previous, ArrowLeft],
              [1, labels.next, ArrowRight],
            ] as const
          ).map(([step, label, Icon]) => (
            <button
              key={step}
              type="button"
              aria-label={label}
              onClick={() => go(step)}
              className="inline-flex size-12 cursor-pointer items-center justify-center rounded-full border border-house-ink transition-colors duration-200 hover:bg-house-ink hover:text-house-shell motion-reduce:transition-none"
            >
              <Icon aria-hidden className="size-5" />
            </button>
          ))}
        </span>
      </div>
    </div>
  );
}
