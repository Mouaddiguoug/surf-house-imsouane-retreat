import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { euros } from "@/features/packages/data/package-ui";
import { RailControls } from "@/features/rooms/components/rail-controls";
import { ROOMS, type Room } from "@/features/rooms/data/rooms";
import { localizeHref, type Locale } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils/cn";

const COPY = {
  en: {
    title: "Sleep by the bay",
    all: "All rooms",
    rail: "The rooms, scroll sideways for more",
    previous: "Previous rooms",
    next: "More rooms",
    kind: { private: "Private", shared: "Shared" },
    sleeps: (n: number) => `${n} sleeps`,
    from: "from",
    onRequest: "Priced with your dates",
  },
  fr: {
    title: "Dormir près de la baie",
    all: "Toutes les chambres",
    rail: "Les chambres, fais défiler sur le côté pour en voir plus",
    previous: "Chambres précédentes",
    next: "Plus de chambres",
    kind: { private: "Privée", shared: "Partagée" },
    sleeps: (n: number) => `${n} couchages`,
    from: "dès",
    onRequest: "Prix selon tes dates",
  },
} as const;

const RAIL_ID = "rooms-rail";

/** "2 sleeps · 18 m²" where both are known, else what the room is. */
function facts(room: Room, locale: Locale) {
  const t = COPY[locale];
  const measured = [
    room.sleeps && t.sleeps(room.sleeps),
    room.size && `${room.size} m²`,
  ].filter(Boolean);
  return measured.length ? measured.join(" · ") : room.detail[locale];
}

/**
 * The rooms, in a rail that runs off the right edge of the page.
 *
 * It opens the sheet that rises over the hero. The heading and the link to
 * every room share a line on the page column; the cards start on that
 * column and bleed past it, so the cut-off card at the edge says there is
 * more without an instruction. Three and a peek on a wide screen, one and a
 * peek on a phone.
 *
 * From lg, on a screen tall enough to hold it, the rail is pinned and the
 * page's vertical scroll drives it sideways; `RailControls` then steps the
 * page instead of the rail, and a card that takes keyboard focus scrolls the
 * page to where that card is in view.
 *
 * Each card goes to the House page, which has the rooms in full. The room
 * data, and what is still to be confirmed in it, is in
 * `features/rooms/data/rooms.ts`.
 */
export function RoomsRail({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const roomsHref = localizeHref("/house#the-rooms", locale);

  return (
    <section id="rooms" aria-labelledby="rooms-title" className="page-section">
      {/* Track and pin: on a wide screen the track is as tall as the rail is
          long, the pin holds the heading and the cards on screen through it,
          and the page's own scroll walks the cards sideways (rooms-track in
          globals.css). Elsewhere both are plain blocks and the rail swipes. */}
      <div className="rooms-track">
        <div className="rooms-pin">
          <div className="page-wrap flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
            <h2
              id="rooms-title"
              className="font-display text-[clamp(2.75rem,6vw,5rem)] leading-[0.95] tracking-[-0.03em] text-balance"
            >
              {t.title}
            </h2>
            <div className="flex items-center gap-6">
              <Link
                href={roomsHref}
                className="group inline-flex min-h-11 items-center gap-2 border-b border-current text-sm font-semibold tracking-[0.14em] uppercase"
              >
                {t.all}
                <ArrowRight
                  aria-hidden
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </Link>
              <RailControls
                railId={RAIL_ID}
                labels={{ previous: t.previous, next: t.next }}
                className="rooms-controls hidden md:flex"
              />
            </div>
          </div>

          <ul
            id={RAIL_ID}
            role="region"
            aria-label={t.rail}
            tabIndex={0}
            className="rooms-rail mt-10 md:mt-12"
          >
            {ROOMS.map((room, index) => (
              <li key={room.slug} className="rooms-card">
                <Link
                  href={roomsHref}
                  className="group block rounded-panel focus-visible:outline-offset-4"
                >
                  <div className="relative aspect-[5/4] overflow-hidden rounded-panel bg-house-sand">
                    <Image
                      src={room.image.src}
                      alt={room.image.alt[locale]}
                      fill
                      sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 82vw"
                      priority={index < 3}
                      style={{
                        objectPosition: room.image.position ?? "50% 50%",
                      }}
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                    />
                    <span className="absolute top-4 left-4 rounded-full bg-house-shell px-3.5 py-1.5 text-xs font-semibold tracking-[0.14em] uppercase">
                      {t.kind[room.kind]}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.05] tracking-[-0.02em] text-balance">
                    {room.name[locale]}
                  </h3>
                  <p className="mt-2 text-sm text-house-muted">
                    {facts(room, locale)}
                  </p>
                  <div className="mt-5 border-t border-border pt-4">
                    <p className="text-base leading-snug text-pretty">
                      {room.line[locale]}
                    </p>
                    <p
                      className={cn(
                        "mt-2 text-sm",
                        !room.from && "text-house-muted",
                      )}
                    >
                      {room.from && room.per ? (
                        <>
                          {t.from}{" "}
                          <span className="font-display text-xl text-house-ink">
                            {euros(room.from, locale)}
                          </span>{" "}
                          / {room.per[locale]}
                        </>
                      ) : (
                        t.onRequest
                      )}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
