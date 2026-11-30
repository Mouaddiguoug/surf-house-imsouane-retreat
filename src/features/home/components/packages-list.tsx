"use client";

import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  House,
  Minus,
  Plus,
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
  /** "Upcoming dates · Direct inquiry", over the calls to action. */
  note?: string;
  /** The package's own page: the row's main way in. */
  href: string;
  cta: string;
  /** A quieter second way in that leaves the site (WhatsApp), in a new tab. */
  ask?: { href: string; label: string; newTab: string };
  src: string;
  alt: string;
  position: string;
};

/**
 * The packages as the reference's treatment menu: the photograph of the
 * open package in a framed arch on the left, held on screen while the
 * column beside it scrolls; on the right the heading and the way in
 * (`intro`, rendered by the server), then the packages as an accordion.
 *
 * One package is open at a time. Its row carries the terracotta toggle and
 * a terracotta rule beneath it, and the arch shows its photograph; closing
 * it leaves the last photograph in place. The panels open by animating
 * their grid row from 0fr to 1fr, so the height follows the content.
 */
export function PackagesList({
  intro,
  items,
}: {
  intro: React.ReactNode;
  items: PackageItem[];
}) {
  const [open, setOpen] = React.useState<number | null>(0);
  const [shown, setShown] = React.useState(0);
  const id = React.useId();

  const toggle = (index: number) => {
    if (open === index) {
      setOpen(null);
      return;
    }
    setOpen(index);
    setShown(index);
  };

  return (
    <div className="packages-layout page-wrap">
      {/* The arch, framed twice: a fine outline, then the sand panel that
          holds the photograph and its caption. */}
      <div className="packages-frame [grid-area:frame]">
        <div className="packages-frame-panel">
          <div className="packages-frame-arch relative bg-house-sand">
            {items.map((item, i) => (
              <Image
                key={item.slug}
                src={item.src}
                alt={i === shown ? item.alt : ""}
                aria-hidden={i !== shown}
                fill
                sizes="(min-width: 1024px) 38vw, 90vw"
                style={{ objectPosition: item.position }}
                className={cn(
                  "object-cover transition-[opacity,scale] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                  i === shown
                    ? "scale-100 opacity-100"
                    : "scale-[1.05] opacity-0",
                )}
              />
            ))}
          </div>
          <p
            aria-hidden
            className="mt-5 text-center text-xs font-semibold tracking-[0.24em] text-house-muted uppercase"
          >
            {items[shown].subtitle}
          </p>
        </div>
      </div>

      <div className="[grid-area:intro]">{intro}</div>

      <ul className="[grid-area:list] border-t border-border">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <li
              key={item.slug}
              className={cn(
                "relative border-b border-border",
                "after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:bg-house-terracotta after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:after:transition-none",
                isOpen ? "after:scale-x-100" : "after:scale-x-0",
              )}
            >
              <h3>
                <button
                  type="button"
                  id={`${id}-head-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={`${id}-panel-${i}`}
                  onClick={() => toggle(i)}
                  className="group flex w-full items-center gap-6 py-7 text-left md:py-9"
                >
                  <span className="flex-1 font-display text-[clamp(2rem,3.4vw,3.25rem)] leading-[1] tracking-[-0.03em] text-balance">
                    {item.name}
                  </span>
                  <span className="hidden text-xs font-semibold tracking-[0.18em] whitespace-nowrap text-house-muted uppercase tabular-nums sm:block">
                    {item.meta}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "inline-flex size-11 shrink-0 items-center justify-center rounded-full border transition-colors duration-300 motion-reduce:transition-none",
                      isOpen
                        ? "border-house-terracotta bg-house-terracotta text-house-shell"
                        : "border-house-ink/25 group-hover:border-house-ink",
                    )}
                  >
                    {isOpen ? (
                      <Minus className="size-4" strokeWidth={2} />
                    ) : (
                      <Plus className="size-4" strokeWidth={2} />
                    )}
                  </span>
                </button>
              </h3>

              <div
                id={`${id}-panel-${i}`}
                role="region"
                aria-labelledby={`${id}-head-${i}`}
                inert={!isOpen}
                className={cn(
                  "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="overflow-hidden">
                  <div className="pb-9">
                    {/* On a phone the row has no room for the meta, so it opens
                        the panel, unless it is the first fact repeated. */}
                    {item.meta !== item.facts[0]?.label && (
                      <p className="mb-3 text-xs font-semibold tracking-[0.18em] text-house-muted uppercase sm:hidden">
                        {item.meta}
                      </p>
                    )}
                    <p className="max-w-[34rem] text-lg leading-relaxed text-pretty text-house-muted">
                      {item.summary}
                    </p>

                    {/* The three facts, as the reference sets them: an icon
                        over a short label, in three ruled columns. */}
                    <ul className="mt-7 grid grid-cols-3 border-y border-border">
                      {item.facts.map((fact) => {
                        const Icon = ICONS[fact.icon];
                        return (
                          <li
                            key={fact.label}
                            className="flex flex-col items-center gap-2.5 px-2 py-5 text-center not-first:border-l not-first:border-border"
                          >
                            <Icon
                              aria-hidden
                              className="size-5 text-house-terracotta"
                              strokeWidth={1.5}
                            />
                            <span className="text-[0.6875rem] font-semibold tracking-[0.14em] text-balance uppercase sm:text-xs">
                              {fact.label}
                            </span>
                          </li>
                        );
                      })}
                    </ul>

                    {item.note && (
                      <p className="mt-6 text-sm text-house-muted">{item.note}</p>
                    )}
                    {/* The way to the package's page is the home page's pill,
                        on a disc; a question to the team, where there is one,
                        sits beside it as a plain link. */}
                    <div
                      className={cn(
                        "flex flex-wrap items-center gap-x-7 gap-y-3",
                        item.note ? "mt-4" : "mt-6",
                      )}
                    >
                      <Link
                        href={item.href}
                        className="inline-flex h-13 items-center gap-3 rounded-full bg-house-ink py-1.5 pr-6 pl-1.5 text-sm font-semibold text-house-shell"
                      >
                        <span className="pill-disc size-10">
                          <ArrowRight aria-hidden className="size-5" />
                        </span>
                        {item.cta}
                      </Link>
                      {item.ask && (
                        <a
                          href={item.ask.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex min-h-11 items-center gap-2 border-b-2 border-house-terracotta text-base font-semibold"
                        >
                          {item.ask.label}
                          <ArrowUpRight
                            aria-hidden
                            className="size-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
                          />
                          <span className="sr-only"> {item.ask.newTab}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
