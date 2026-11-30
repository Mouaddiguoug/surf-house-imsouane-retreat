"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import * as React from "react";

import { WHATSAPP_HREF } from "@/components/shared/contact-channels";
import { BookButton } from "@/features/booking/components/book-button";
import { euros } from "@/features/packages/data/package-ui";
import { ROOMS, type Room } from "@/features/rooms/data/rooms";
import type { Locale } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils/cn";

type Kind = "all" | Room["kind"];

const COPY = {
  en: {
    title: ["Rooms, studios", ["and", "the", "dorm."]],
    intro:
      "Six places to sleep in the first surf house in Imsouane, open since 2012: private doubles, a studio and an apartment with their own corners, a suite, and the dorm. Every stay comes with breakfast, dinner and the daily Sunset Tea.",
    filterLabel: "Filter the rooms",
    type: "Type",
    kinds: { all: "All", private: "Private", shared: "Shared" },
    showing: (n: number, total: number) =>
      n === total ? `Showing all ${total}` : `Showing ${n} of ${total}`,
    sleeps: (n: number) => `Sleeps ${n}`,
    from: "from",
    night: "night",
    onRequest: "Priced with your dates",
    book: "Book",
    ask: "Ask about it",
    newTab: " (WhatsApp, opens in a new tab)",
    message: (room: string) =>
      `Hello, I'd like to ask about the ${room} at the House.`,
  },
  fr: {
    title: ["Chambres, studios", ["et", "le", "dortoir."]],
    intro:
      "Six façons de dormir dans la première surf house d'Imsouane, ouverte depuis 2012 : des chambres doubles, un studio et un appartement avec leur propre coin, une suite, et le dortoir. Chaque séjour comprend le petit-déjeuner, le dîner et le Sunset Tea quotidien.",
    filterLabel: "Filtrer les chambres",
    type: "Type",
    kinds: { all: "Tout", private: "Privée", shared: "Partagée" },
    showing: (n: number, total: number) =>
      n === total ? `Les ${total} affichées` : `${n} sur ${total}`,
    sleeps: (n: number) => `${n} couchages`,
    from: "dès",
    night: "nuit",
    onRequest: "Prix selon tes dates",
    book: "Réserver",
    ask: "Poser une question",
    newTab: " (WhatsApp, s'ouvre dans un nouvel onglet)",
    message: (room: string) =>
      `Bonjour, j'aimerais en savoir plus sur ${room} à la House.`,
  },
} as const;

const KINDS: Kind[] = ["all", "private", "shared"];

/** "Sleeps 2 · 18 m²", only from what is actually known about the room. */
function measured(room: Room, locale: Locale) {
  const t = COPY[locale];
  return [room.sleeps && t.sleeps(room.sleeps), room.size && `${room.size} m²`]
    .filter(Boolean)
    .join(" · ");
}

/**
 * The House page's opening: the rooms as an index, after a hotel's "villas,
 * suites and rooms" page. The heading with its second line on terracotta
 * blocks and the intro beside it; a filter panel; then every
 * room as an arch-topped photograph with its kind on a tag, the room's
 * name, what is known about it, a line, the price where there is one, and
 * the two ways in: a question on WhatsApp, or the stay in the shop.
 *
 * The only filter is the one the data can answer honestly, private or
 * shared. Sizes, beds and prices print as soon as `rooms.ts` has them.
 */
export function HouseRooms({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [kind, setKind] = React.useState<Kind>("all");
  const rooms = ROOMS.filter((room) => kind === "all" || room.kind === kind);
  const [first, words] = t.title;

  return (
    <section
      id="the-rooms"
      aria-labelledby="the-rooms-title"
      className="page-section pt-32 sm:pt-36 lg:pt-40"
    >
      <div className="page-wrap">
        <div className="grid gap-10 min-[900px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[900px]:items-end min-[900px]:gap-16">
          <div>
            <h1
              id="the-rooms-title"
              className="font-display text-[clamp(3rem,7vw,6.5rem)] leading-[0.92] tracking-[-0.035em]"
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
            </h1>
          </div>
          <div className="max-w-[34rem] pb-3">
            <p className="text-lg leading-relaxed text-pretty text-house-muted">
              {t.intro}
            </p>
          </div>
        </div>

        {/* The filter panel: one honest question, as a row of pills. */}
        <div
          role="group"
          aria-label={t.filterLabel}
          className="mt-12 flex flex-wrap items-center justify-between gap-x-8 gap-y-4 rounded-panel border border-house-ink/10 bg-house-shell px-5 py-4 sm:px-6 md:mt-16"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="text-xs font-semibold tracking-[0.24em] text-house-muted uppercase">
              {t.type}
            </span>
            <div className="flex flex-wrap gap-2">
              {KINDS.map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-pressed={kind === k}
                  onClick={() => setKind(k)}
                  className={cn(
                    "inline-flex h-11 items-center rounded-full border px-5 text-sm font-semibold transition-colors duration-200 motion-reduce:transition-none",
                    kind === k
                      ? "border-house-ink bg-house-ink text-house-shell"
                      : "border-house-ink/20 hover:border-house-ink",
                  )}
                >
                  {t.kinds[k]}
                </button>
              ))}
            </div>
          </div>
          <p aria-live="polite" className="text-sm text-house-muted">
            {t.showing(rooms.length, ROOMS.length)}
          </p>
        </div>

        <ul className="mt-12 grid gap-x-8 gap-y-16 sm:grid-cols-2 md:mt-14 lg:grid-cols-3">
          {rooms.map((room, index) => {
            const name = room.name[locale];
            const facts = measured(room, locale);
            const ask = `${WHATSAPP_HREF}?text=${encodeURIComponent(t.message(name))}`;
            return (
              <li key={room.slug} className="room-card group flex flex-col">
                <div className="room-arch relative bg-house-sand">
                  <Image
                    src={room.image.src}
                    alt={room.image.alt[locale]}
                    fill
                    priority={index < 3}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                    style={{ objectPosition: room.image.position ?? "50% 50%" }}
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                  />
                  <span className="absolute bottom-5 left-5 rounded-full bg-house-shell px-4 py-2 text-xs font-semibold tracking-[0.18em] uppercase">
                    {t.kinds[room.kind]}
                  </span>
                </div>

                <p className="mt-7 text-xs font-semibold tracking-[0.22em] text-house-muted uppercase">
                  {room.detail[locale]}
                </p>
                <h2 className="mt-2 font-display text-[clamp(2rem,3vw,2.75rem)] leading-[1] tracking-[-0.03em] text-balance">
                  {name}
                </h2>
                {facts && (
                  <p className="mt-3 text-xs font-semibold tracking-[0.2em] uppercase tabular-nums">
                    {facts}
                  </p>
                )}
                <p className="mt-3 text-base leading-relaxed text-pretty text-house-muted">
                  {room.line[locale]}
                </p>

                <div className="mt-auto pt-6">
                  <div className="border-t border-border pt-5">
                    <p className="text-sm text-house-muted">
                      {room.from && room.per ? (
                        <>
                          {t.from}{" "}
                          <span className="font-display text-3xl text-house-ink">
                            {euros(room.from, locale)}
                          </span>{" "}
                          / {room.per[locale] ?? t.night}
                        </>
                      ) : (
                        t.onRequest
                      )}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <BookButton
                        packageSlug="original-stay"
                        variant="clay"
                        className="h-12 gap-3 rounded-full py-1 pr-5 pl-1 text-sm tracking-normal normal-case"
                      >
                        <span className="pill-disc size-10">
                          <ArrowRight aria-hidden className="size-5" />
                        </span>
                        {t.book}
                      </BookButton>
                      <a
                        href={ask}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex min-h-11 items-center gap-2 text-sm font-semibold tracking-[0.14em] uppercase"
                      >
                        {t.ask}
                        <ArrowUpRight
                          aria-hidden
                          className="size-4 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
                        />
                        <span className="sr-only">{t.newTab}</span>
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
