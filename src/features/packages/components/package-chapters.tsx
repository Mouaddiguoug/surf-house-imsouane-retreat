import { ArrowRight, Check, ChevronDown, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { contactChannels } from "@/components/shared/contact-channels";
import { Yaz } from "@/features/home/components/founder-quote";
import { HERO_END_ID } from "@/lib/constants/hero";
import type { Locale } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils/cn";

/*
 * The package pages' chapters, in the home page's language. Each is a
 * home section's shape with the package's own words poured in, so a
 * package page reads as a continuation of the home page rather than a
 * different site: the pinned photograph and the sheet that rises over it,
 * the arch, the ruled lists, the evening band of numbered rows, the close
 * on ink.
 */

/** The 7:5 grid the home chapters use from 900px. */
export const SEVEN_FIVE =
  "grid gap-10 min-[900px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[900px]:gap-16";

/** The pill every way in on the home page wears: a disc, then the words. */
export const PILL =
  "h-14 gap-3 rounded-full py-1.5 pr-6 pl-1.5 text-sm tracking-normal normal-case";

/** "A. B. C." → ["A.", "B.", "C."], so the last can take the accent. */
export function sentences(text: string) {
  return text.split(/(?<=[.!?]) /);
}

/** "Imsouane, beyond the waves" → ["Imsouane, beyond the ", "waves"]. */
export function splitLast(text: string): [string, string] {
  const match = /^(.*[ '’])(\S+)$/.exec(text);
  return match ? [match[1]!, match[2]!] : ["", text];
}

const NEW_TAB = {
  en: "(opens in a new tab)",
  fr: "(s'ouvre dans un nouvel onglet)",
} as const satisfies Record<Locale, string>;

/** The quiet link that sits beside a pill: words and an arrow. */
function TextLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline-offset-4 hover:underline"
    >
      {label}
      <ArrowRight aria-hidden className="size-4" />
    </Link>
  );
}

/* Hero ---------------------------------------------------------------- */

export type HeroFact = { term: string; detail: string };

/**
 * The home hero's shape on a photograph: full bleed and pinned while the
 * page rises over it, the name along its foot with its second line in the
 * hero's terracotta, the case for the package under it, the way in as the
 * hero's pill with a quiet link beside it, and the facts in a column
 * opposite from lg. `action` is the pill, built by the page: a book button
 * on a product that is sold, a WhatsApp question on one that is not.
 */
export function PackagePageHero({
  id,
  image,
  imagePosition,
  lines,
  lede,
  action,
  secondary,
  facts,
  factsLabel,
  bright = false,
}: {
  id: string;
  image: string;
  imagePosition?: string;
  lines: readonly [string, string];
  lede: string;
  action: ReactNode;
  secondary: { href: string; label: string };
  facts: readonly HeroFact[];
  factsLabel: string;
  /** A pale photograph: darkened all over so the copy holds on it. */
  bright?: boolean;
}) {
  return (
    <section
      id={id}
      className="home-hero relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-house-deep text-house-shell hero-pin:sticky hero-pin:top-0 hero-pin:h-svh"
    >
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          style={{ objectPosition: imagePosition ?? "50% 50%" }}
          className="hero-footage object-cover"
        />
        <div className="hero-scrim absolute inset-0" />
        {/* A white room behind the copy needs an even wash as well. */}
        {bright && <div className="absolute inset-0 bg-house-deep/40" />}
        <div className="hero-dusk absolute inset-0 bg-house-deep opacity-0" />
      </div>

      <div className="hero-copy page-wrap grid gap-x-16 gap-y-10 pt-28 pb-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:items-end lg:pb-[clamp(2rem,5vh,3.5rem)]">
        <div>
          <h1 className="font-display text-[clamp(2.75rem,6vw,5.75rem)] leading-[1] tracking-[-0.03em] text-balance">
            <span className="block">{lines[0]}</span>
            <span className="block text-house-terracotta-light">
              {lines[1]}
            </span>
          </h1>
          <p className="mt-6 max-w-[36rem] text-lg leading-relaxed text-pretty">
            {lede}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            {action}
            <TextLink {...secondary} />
          </div>
        </div>

        <dl
          aria-label={factsLabel}
          className="grid gap-x-6 sm:grid-cols-[repeat(auto-fit,minmax(9rem,1fr))] lg:grid-cols-1"
        >
          {facts.map((fact) => (
            <div
              key={fact.term}
              className="flex items-baseline justify-between gap-4 border-t border-house-shell/25 py-3 sm:block"
            >
              <dt className="text-xs font-semibold tracking-[0.18em] text-house-shell/75 uppercase">
                {fact.term}
              </dt>
              <dd className="text-right text-base sm:mt-1 sm:text-left">
                {fact.detail}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/**
 * The sand sheet that rises over the pinned hero, its top corners rounded
 * like the panels on it. Its top is where the navbar stops being
 * transparent (HERO_END_ID), so a page that uses it must be listed in
 * HERO_ROUTES.
 */
export function HeroSheet({ children }: { children: ReactNode }) {
  return (
    <div
      id={HERO_END_ID}
      className="relative z-10 rounded-t-panel bg-background pt-14 md:pt-16 min-[900px]:pt-20"
    >
      {children}
    </div>
  );
}

/* Arch ---------------------------------------------------------------- */

/**
 * The Original Stay's chapter on the home page: the heading in short lines
 * with the last in terracotta, a lead and any ruled paragraphs under it,
 * and a photograph in an arch as tall as the column. `chips`, where given,
 * open the column as the home chapter's do; `optional` chips are dashed,
 * the home page's mark for what is added rather than included.
 */
export function ArchChapter({
  id,
  lines,
  body,
  image,
  chips,
}: {
  id: string;
  lines: readonly string[];
  body: readonly string[];
  image: { src: string; alt: string; position?: string };
  chips?: { label: string; items: readonly string[]; optional?: boolean };
}) {
  const [lead, ...rest] = body;
  // A heading and one paragraph are too little to span the arch's height,
  // so they keep together and centre beside it instead of splitting to its
  // top and foot.
  const compact = rest.length === 0 && !chips;

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="page-section">
      <div className={cn("stay-grid page-wrap", compact && "stay-grid-compact")}>
        <h2
          id={`${id}-title`}
          className="[grid-area:head] font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.92] tracking-[-0.035em] text-balance"
        >
          {lines.map((line, i) => (
            <span
              key={line}
              className={cn(
                "block",
                i === lines.length - 1 && "text-house-terracotta",
              )}
            >
              {line}
            </span>
          ))}
        </h2>

        <div className={cn("[grid-area:detail]", !compact && "lg:self-end")}>
          {chips && (
            <ul
              aria-label={chips.label}
              className="mb-7 flex flex-wrap gap-2.5"
            >
              {chips.items.map((chip) => (
                <li
                  key={chip}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-full border pr-4 pl-3 text-sm",
                    chips.optional
                      ? "border-dashed border-house-ink/35"
                      : "border-house-ink/15 bg-house-sand",
                  )}
                >
                  <Plus
                    aria-hidden
                    className="size-4 text-house-terracotta"
                    strokeWidth={1.75}
                  />
                  {chip}
                </li>
              ))}
            </ul>
          )}
          <p className="max-w-[34rem] text-lg leading-relaxed text-pretty text-house-muted lg:text-xl">
            {lead}
          </p>
          {rest.length > 0 && (
            <div className="mt-9 grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {rest.map((paragraph) => (
                <p
                  key={paragraph}
                  className="border-t border-house-ink/15 pt-5 text-base leading-relaxed text-pretty"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          )}
        </div>

        <div className="stay-arch [grid-area:media] relative bg-house-sand">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 90vw"
            style={{ objectPosition: image.position ?? "50% 50%" }}
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}

/* Motto --------------------------------------------------------------- */

/**
 * The home page's pause on deep ocean: the yaz between two rules, one line
 * in the display italic, and a caption beneath in small capitals.
 */
export function MottoBand({
  line,
  caption,
  flush = false,
}: {
  line: string;
  caption: string;
  /** No space after the band, when a full-bleed band follows it directly. */
  flush?: boolean;
}) {
  return (
    <section aria-label={line} className={cn("page-section", flush && "pb-0!")}>
      <div className="flex flex-col items-center bg-house-ocean-deep px-[var(--gutter)] py-14 text-center text-house-shell md:py-16 lg:py-20">
        <div
          aria-hidden
          className="flex items-center gap-5 text-house-terracotta-light"
        >
          <span className="h-px w-16 bg-house-shell/30 md:w-20" />
          <Yaz className="size-6" />
          <span className="h-px w-16 bg-house-shell/30 md:w-20" />
        </div>
        <p className="mt-7 max-w-[22ch] font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-balance italic md:mt-8 lg:max-w-none">
          {line}
        </p>
        <p className="mt-6 text-xs font-semibold tracking-[0.24em] text-house-shell/75 uppercase md:mt-7 md:text-sm">
          {caption}
        </p>
      </div>
    </section>
  );
}

/* Framed arch --------------------------------------------------------- */

/**
 * The home surf chapter's frame: a photograph in a framed arch, held on
 * screen from lg while the column beside it scrolls. The column opens on
 * the heading with its second line set word by word on terracotta, then
 * the lead and any paragraphs after it; `children` follow underneath.
 */
export function FramedChapter({
  id,
  image,
  caption,
  heading,
  body,
  children,
}: {
  id: string;
  image: { src: string; alt: string; position?: string };
  caption: string;
  heading: readonly [string, string];
  body: readonly string[];
  children?: ReactNode;
}) {
  const [lead, ...rest] = body;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="page-section">
      <div className="packages-layout page-wrap">
        <div className="packages-frame [grid-area:frame]">
          <div className="packages-frame-panel">
            <div className="packages-frame-arch relative bg-house-sand">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 38vw, 90vw"
                style={{ objectPosition: image.position ?? "50% 50%" }}
                className="object-cover"
              />
            </div>
            <p
              aria-hidden
              className="mt-5 text-center text-xs font-semibold tracking-[0.24em] text-house-muted uppercase"
            >
              {caption}
            </p>
          </div>
        </div>

        <div className="[grid-area:intro]">
          <h2
            id={`${id}-title`}
            className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.92] tracking-[-0.035em]"
          >
            <span className="block">{heading[0]}</span>
            <span className="mt-[0.08em] flex flex-wrap gap-[0.12em]">
              {heading[1].split(" ").map((word, i) => (
                <span
                  key={`${word}-${i}`}
                  className="rounded-[0.12em] bg-house-terracotta-light px-[0.08em] pb-[0.06em]"
                >
                  {word}
                </span>
              ))}
            </span>
          </h2>
          <p className="mt-7 max-w-[34rem] text-lg leading-relaxed text-pretty text-house-muted lg:text-xl">
            {lead}
          </p>
          {rest.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-5 max-w-[34rem] text-base leading-relaxed text-pretty"
            >
              {paragraph}
            </p>
          ))}
        </div>

        {children && <div className="[grid-area:list]">{children}</div>}
      </div>
    </section>
  );
}

/* Windows and bands ---------------------------------------------------- */

/**
 * One of the home page's Imsouane windows: a full screen cut onto a
 * photograph fixed to the viewport, so the picture holds still while the
 * window's edges slide past it. The heading runs along the foot with its
 * last word in terracotta; two paragraphs sit side by side from 900px.
 */
export function PlaceWindow({
  id,
  src,
  alt,
  eyebrow,
  title,
  body,
}: {
  id: string;
  src: string;
  alt: string;
  eyebrow?: string;
  title: string;
  body: readonly string[];
}) {
  const [lead, accent] = splitLast(title);
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="page-section">
      <div className="place-window flex items-end">
        <div className="place-window-media">
          <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
        </div>
        <div aria-hidden className="place-scrim place-scrim-deep absolute inset-0" />
        <div className="place-copy relative text-house-shell">
          {eyebrow && (
            <p className="mb-4 text-xs font-semibold tracking-[0.24em] text-house-shell/80 uppercase">
              {eyebrow}
            </p>
          )}
          <h2
            id={`${id}-title`}
            className="max-w-[14ch] font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[1.02] tracking-[-0.03em] text-balance"
          >
            {lead}
            <span className="text-house-terracotta-light">{accent}</span>
          </h2>
          <div
            className={cn(
              "mt-6 grid gap-x-10 gap-y-4",
              body.length > 1 ? "max-w-[60rem] min-[900px]:grid-cols-2" : "max-w-[40rem]",
            )}
          >
            {body.map((paragraph) => (
              <p key={paragraph} className="text-base leading-relaxed text-pretty md:text-lg">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The evening band: a photograph nearly a screen tall under a deep scrim
 * and wash, the title and the paragraphs in two columns along its foot.
 * It runs straight into the week rail's ground beneath it, so it keeps no
 * section gap of its own.
 */
export function EveningBand({
  id,
  src,
  alt,
  title,
  body,
}: {
  id: string;
  src: string;
  alt: string;
  title: string;
  body: readonly string[];
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="page-section pb-0!">
      <div className="bg-house-evening text-house-shell">
        <div className="relative isolate flex min-h-[88svh] items-end">
          <div className="absolute inset-0 -z-10">
            <Image src={src} alt={alt} fill sizes="100vw" className="object-cover" />
            {/* Bright skies sit where the paragraphs do, so the deep scrim
                and an even wash over the whole frame. */}
            <div aria-hidden className="place-scrim-deep absolute inset-0" />
            <div aria-hidden className="absolute inset-0 bg-house-deep/40" />
          </div>
          <div className="page-wrap grid gap-6 pt-28 pb-14 min-[900px]:grid-cols-2 min-[900px]:items-end min-[900px]:gap-16 min-[900px]:pb-20">
            <h2
              id={`${id}-title`}
              className="font-display text-[clamp(2.5rem,4.6vw,4.5rem)] leading-[0.98] tracking-[-0.03em] text-balance"
            >
              {title}
            </h2>
            <div className="max-w-[34rem]">
              {body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-relaxed text-pretty not-first:mt-4 md:text-lg"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Included ------------------------------------------------------------ */

export type IncludedItem = string | { term: string; detail: string };

export type IncludedGroup = {
  title: string;
  items: readonly IncludedItem[];
  /**
   * Things you can add rather than things you get. They take a dashed
   * plus, not a terracotta tick: a tick beside a paid extra reads as a
   * promise that it is included.
   */
  optional?: boolean;
};

/**
 * The home page's questions block, for the list a reader checks a card
 * against: the heading and the shape of the stay held on the left, the
 * lists on the right ticked with the house's terracotta discs, and the
 * notes as the same plain disclosures as the home FAQ.
 */
export function PackageIncluded({
  id,
  heading,
  intro,
  groups,
  notes,
}: {
  id: string;
  heading: string;
  intro: readonly string[];
  groups: readonly IncludedGroup[];
  notes: readonly { title: string; body: string }[];
}) {
  return (
    <section id={id} className="page-section">
      <div className="page-wrap grid gap-12 min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[900px]:gap-16">
        <div className="min-[900px]:sticky min-[900px]:top-28 min-[900px]:self-start">
          <h2 className="font-display text-[clamp(2.5rem,4.6vw,4.25rem)] leading-[0.98] tracking-[-0.03em] text-balance">
            {heading}
          </h2>
          {intro.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-5 max-w-[30rem] text-base leading-relaxed text-pretty text-house-muted first-of-type:mt-6 first-of-type:text-lg"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div>
          <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {groups.map((group) => (
              <div key={group.title}>
                <h3 className="font-display text-2xl leading-[1.1] tracking-[-0.02em]">
                  {group.title}
                </h3>
                <ul className="mt-5 border-t border-house-ink">
                  {group.items.map((item) => {
                    const key = typeof item === "string" ? item : item.term;
                    return (
                      <li
                        key={key}
                        className="flex gap-3 border-b border-house-ink/15 py-3.5 text-base leading-snug"
                      >
                        {group.optional ? (
                          <span
                            aria-hidden
                            className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full border border-dashed border-house-ink/45 text-house-muted"
                          >
                            <Plus className="size-3" strokeWidth={2.5} />
                          </span>
                        ) : (
                          <span
                            aria-hidden
                            className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-house-terracotta text-house-shell"
                          >
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                        )}
                        {typeof item === "string" ? (
                          <span>{item}</span>
                        ) : (
                          <span>
                            <span className="font-semibold">{item.term}</span>
                            <span className="text-house-muted">
                              {" "}
                              — {item.detail}
                            </span>
                          </span>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 border-t border-house-ink">
            {notes.map((note) => (
              <details
                key={note.title}
                className="details-reveal group border-b border-house-ink/20"
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                  {note.title}
                  <ChevronDown
                    aria-hidden
                    className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                  />
                </summary>
                <p className="max-w-[62ch] pb-6 text-base leading-relaxed text-pretty text-house-muted">
                  {note.body}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Rows ---------------------------------------------------------------- */

export type RowEntry = { time: string; title: string; body: string };

/**
 * Numbered or dated rows on the evening ground: the heading held beside
 * them from 900px, one entry to a ruled row, its marker in terracotta and
 * its title set large in the display face. Sits inside a dark band the
 * page provides (`bg-house-evening`), so it can follow a photograph in the
 * same band or stand alone.
 */
export function EveningRows({
  id,
  heading,
  intro,
  entries,
  note,
}: {
  id: string;
  heading: string;
  intro: string;
  entries: readonly RowEntry[];
  note?: string;
}) {
  return (
    <div
      id={id}
      className="page-wrap grid gap-10 py-16 min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[900px]:gap-16 min-[900px]:py-24"
    >
      <div className="min-[900px]:sticky min-[900px]:top-28 min-[900px]:self-start">
        <h2 className="font-display text-[clamp(2.25rem,4vw,3.75rem)] leading-[1] tracking-[-0.03em] text-balance">
          {heading}
        </h2>
        <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-pretty text-house-shell/80">
          {intro}
        </p>
      </div>

      <div>
        <ol className="border-t border-house-shell/25">
          {entries.map((entry) => (
            <li
              key={entry.time}
              className="grid gap-2 border-b border-house-shell/15 py-7 sm:grid-cols-[6.5rem_minmax(0,1fr)] sm:gap-6 md:py-9"
            >
              <p className="pt-2 text-sm font-semibold tracking-[0.18em] text-house-terracotta-light uppercase tabular-nums">
                {entry.time}
              </p>
              <div>
                <h3 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.025em] text-balance">
                  {entry.title}
                </h3>
                <p className="mt-3 max-w-[34rem] text-base leading-relaxed text-pretty text-house-shell/80">
                  {entry.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
        {note && (
          <p className="mt-7 max-w-[40rem] text-sm leading-relaxed text-pretty text-house-shell/70">
            {note}
          </p>
        )}
      </div>
    </div>
  );
}

/* Close --------------------------------------------------------------- */

/**
 * The home page's close, on ink: the promise large with everything after
 * its first sentence in terracotta, the way in as the hero's pill (built
 * by the page, like the hero's), and the direct lines to the house beside
 * it under `asideTitle`.
 */
export function PackageClose({
  id,
  heading,
  body,
  action,
  secondary,
  asideTitle,
  locale,
}: {
  id: string;
  heading: string;
  body: readonly string[];
  action: ReactNode;
  secondary: { href: string; label: string };
  asideTitle: string;
  locale: Locale;
}) {
  const [first, ...rest] = sentences(heading);

  return (
    <section
      id={id}
      className="bg-house-ink py-20 text-house-shell min-[900px]:py-28"
    >
      <div className={cn("page-wrap min-[900px]:items-end", SEVEN_FIVE)}>
        <div>
          <h2 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.03em] text-balance">
            <span className="block">{first}</span>
            {rest.length > 0 && (
              <span className="block text-house-terracotta-light">
                {rest.join(" ")}
              </span>
            )}
          </h2>
          {body.map((paragraph) => (
            <p
              key={paragraph}
              className="mt-5 max-w-[40ch] text-lg leading-relaxed text-pretty text-house-shell/80 first-of-type:mt-7"
            >
              {paragraph}
            </p>
          ))}
          <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-4">
            {action}
            <TextLink {...secondary} />
          </div>
        </div>

        <div className="border-t border-house-shell/30 pt-8 min-[900px]:border-t-0 min-[900px]:border-l min-[900px]:pt-0 min-[900px]:pl-10">
          <p className="font-display text-2xl">{asideTitle}</p>
          <ul className="mt-5 flex flex-col">
            {contactChannels(locale).map(
              ({ icon: Icon, prefix, label, href, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="inline-flex min-h-11 items-center gap-3 text-base text-house-shell underline-offset-4 hover:underline"
                  >
                    <Icon aria-hidden className="size-4 shrink-0" />
                    <span className="sr-only">{prefix}: </span>
                    {label}
                    {external && (
                      <span className="sr-only"> {NEW_TAB[locale]}</span>
                    )}
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
