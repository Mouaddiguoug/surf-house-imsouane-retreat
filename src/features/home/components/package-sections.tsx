import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  House,
  Receipt,
  Star,
  Users,
  Video,
  Waves,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";

import type { FactIcon, HomeFact } from "@/features/home/data/home-packages";
import { cn } from "@/lib/utils/cn";

const ICONS: Record<FactIcon, typeof Waves> = {
  house: House,
  waves: Waves,
  receipt: Receipt,
  calendar: CalendarDays,
  level: Waves,
  group: Users,
  clock: Clock,
  star: Star,
  video: Video,
};

export type PackageItem = {
  slug: string;
  name: string;
  subtitle: string;
  summary: string;
  /** "From €45 · 3 nights", or the programme's first fact. */
  meta: string;
  facts: HomeFact[];
  /** The package's own page: the section's main way in. */
  href: string;
  cta: string;
  /** A quieter second way in that leaves the site (WhatsApp), in a new tab. */
  ask?: { href: string; label: string; newTab: string };
  /** A second way in rendered by the caller (Custom Surf's request button). */
  secondary?: React.ReactNode;
  src: string;
  alt: string;
  position: string;
};

/**
 * One section per package, each with its own heading.
 *
 * Each reuses the Original Stay's grid (`stay-grid`), so the four products
 * on the page read as one family: the name and its promise at the top of
 * one column, the facts and the way in at its foot, the photograph beside
 * them. The sections alternate sides so the eye zigzags down the chapter,
 * and the middle one, The Foundation, the learners' week, sits on the
 * chapter's ocean band, so the run has a centre rather than three equal
 * rows.
 */
export function PackageSections({ items }: { items: PackageItem[] }) {
  return (
    <div>
      {items.map((item, i) => (
        <PackageSection
          key={item.slug}
          item={item}
          flip={i % 2 === 0}
          band={item.slug === "foundation"}
        />
      ))}
    </div>
  );
}

function PackageSection({
  item,
  flip,
  band,
}: {
  item: PackageItem;
  flip: boolean;
  band: boolean;
}) {
  const titleId = `${item.slug}-title`;
  // The meta repeats the first fact for the programmes; only Custom Surf's
  // price earns its own line.
  const showMeta = item.meta && item.meta !== item.facts[0]?.label;

  const grid = (
    <div className={cn("stay-grid package-grid page-wrap", flip && "stay-grid-flip")}>
      <h2
        id={titleId}
        className="[grid-area:head] font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] tracking-[-0.035em] text-balance"
      >
        <span className="block">{item.name}</span>
        <span
          className={cn(
            "mt-2 block text-[0.55em] leading-[1.05] tracking-[-0.02em]",
            band ? "text-house-terracotta-light" : "text-house-terracotta",
          )}
        >
          {item.subtitle}
        </span>
      </h2>

      <div className="[grid-area:detail] lg:self-end">
        {showMeta && (
          <p
            className={cn(
              "mb-4 text-xs font-semibold tracking-[0.18em] uppercase tabular-nums",
              band ? "text-house-shell/75" : "text-house-muted",
            )}
          >
            {item.meta}
          </p>
        )}
        <p
          className={cn(
            "max-w-136 text-lg leading-relaxed text-pretty lg:text-xl",
            band ? "text-house-shell/85" : "text-house-muted",
          )}
        >
          {item.summary}
        </p>

        {/* The three facts: an icon over a short label, in ruled columns. */}
        <ul
          className={cn(
            "mt-8 grid max-w-136 grid-cols-3 border-y",
            band ? "border-house-shell/20" : "border-border",
          )}
        >
          {item.facts.map((fact) => {
            const Icon = ICONS[fact.icon];
            return (
              <li
                key={fact.label}
                className={cn(
                  "flex flex-col items-center gap-2.5 px-2 py-5 text-center not-first:border-l",
                  band ? "not-first:border-house-shell/20" : "not-first:border-border",
                )}
              >
                <Icon
                  aria-hidden
                  className={cn(
                    "size-5",
                    band ? "text-house-terracotta-light" : "text-house-terracotta",
                  )}
                  strokeWidth={1.5}
                />
                <span className="text-xs font-semibold tracking-[0.14em] text-balance uppercase">
                  {fact.label}
                </span>
              </li>
            );
          })}
        </ul>

        <div
          className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3"
        >
          <Link
            href={item.href}
            className={cn(
              "inline-flex h-14 items-center gap-3 rounded-full py-1.5 pr-6 pl-1.5 text-sm font-semibold",
              band ? "bg-house-shell text-house-ink" : "bg-house-ink text-house-shell",
            )}
          >
            <span className="pill-disc">
              <ArrowRight aria-hidden className="size-5" />
            </span>
            {item.cta}
          </Link>
          {item.ask && (
            <a
              href={item.ask.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "group/link inline-flex min-h-11 items-center gap-2 border-b-2 text-base font-semibold",
                band ? "border-house-terracotta-light" : "border-house-terracotta",
              )}
            >
              {item.ask.label}
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
              />
              <span className="sr-only"> {item.ask.newTab}</span>
            </a>
          )}
          {item.secondary}
        </div>
      </div>

      <div
        className="stay-arch [grid-area:media] relative bg-house-sand"
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 45vw, 90vw"
          style={{ objectPosition: item.position }}
          className="object-cover"
        />
      </div>
    </div>
  );

  return (
    <section id={item.slug} aria-labelledby={titleId} className="page-section">
      {band ? (
        <div className="bg-house-ocean-deep py-16 text-house-shell md:py-20 min-[900px]:py-24 lg:py-28">
          {grid}
        </div>
      ) : (
        grid
      )}
    </section>
  );
}
