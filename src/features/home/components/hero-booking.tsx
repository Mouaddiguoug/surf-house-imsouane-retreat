"use client";

import { Minus, Plus, Waves } from "lucide-react";
import * as React from "react";

import { WHATSAPP_HREF } from "@/components/shared/contact-channels";
import { buttonVariants } from "@/components/ui/button";
import { euros, perLabel } from "@/features/packages/data/package-ui";
import { packageBySlug } from "@/features/packages/data/packages";
import { useNow } from "@/lib/hooks/use-now";
import type { Locale } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils/cn";
import { addDays, toIsoDate } from "@/lib/utils/date";

/** The Original Stay's minimum, and what the card opens on. */
const MIN_NIGHTS = 3;
const DEFAULT_LEAD_DAYS = 14;
const DEFAULT_NIGHTS = 7;
/** Past this it is a group, and a group is a conversation. */
const MAX_GUESTS = 10;

const COPY = {
  en: {
    form: "Request a stay",
    checkIn: "Check-in",
    checkOut: "Check-out",
    guests: "Guests",
    fewer: "One guest fewer",
    more: "One guest more",
    from: (per: string) => `${per} from`,
    perPerson: "per person",
    submit: "Request your stay",
    newTab: "(opens WhatsApp in a new tab)",
    summary: (nights: number, guests: number) =>
      `${nights} nights, ${guests} ${guests === 1 ? "guest" : "guests"}. Sent on WhatsApp; the House confirms your room and price.`,
    message: (from: string, to: string, nights: number, guests: number) =>
      `Hello! I'd like to stay at Surf House Imsouane from ${from} to ${to} (${nights} nights), for ${guests} ${guests === 1 ? "guest" : "guests"}. Is there room?`,
  },
  fr: {
    form: "Demander un séjour",
    checkIn: "Arrivée",
    checkOut: "Départ",
    guests: "Voyageurs",
    fewer: "Un voyageur de moins",
    more: "Un voyageur de plus",
    from: (per: string) => `${per} dès`,
    perPerson: "par personne",
    submit: "Demander mon séjour",
    newTab: "(ouvre WhatsApp dans un nouvel onglet)",
    summary: (nights: number, guests: number) =>
      `${nights} nuits, ${guests} ${guests === 1 ? "voyageur" : "voyageurs"}. Envoyé sur WhatsApp\u00a0; la House confirme ta chambre et le prix.`,
    message: (from: string, to: string, nights: number, guests: number) =>
      `Bonjour ! J'aimerais séjourner à Surf House Imsouane du ${from} au ${to} (${nights} nuits), pour ${guests} ${guests === 1 ? "voyageur" : "voyageurs"}. Est-ce qu'il reste de la place ?`,
  },
} as const;

function fromIso(iso: string): Date {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year ?? 0, (month ?? 1) - 1, day ?? 1);
}

const shift = (iso: string, days: number) =>
  toIsoDate(addDays(fromIso(iso), days));

/** Rounded, because a night that crosses a clock change is not 24 hours. */
const nightsBetween = (from: string, to: string) =>
  Math.round((fromIso(to).getTime() - fromIso(from).getTime()) / 86_400_000);

/**
 * The hero's booking card: when, how many, and what it starts at.
 *
 * It hands over to WhatsApp with the dates and guests already written,
 * because that is the only channel that keeps them: the Bookinglayer shop
 * takes no dates in its URL. Swap `WHATSAPP_HREF` for the shop's own deep
 * link once it has one.
 *
 * The price does not move with the dates. €45 is three nights in the shared
 * dorm, not a nightly rate, and the house prices longer stays and private
 * rooms itself; multiplying it here would be inventing a figure.
 */
export function HeroBooking({
  locale,
  className,
}: {
  locale: Locale;
  className?: string;
}) {
  const t = COPY[locale];
  const stay = packageBySlug("original-stay", locale);
  const id = React.useId();

  const now = useNow();
  const today = now === null ? "" : toIsoDate(new Date(now));

  // `null` is "untouched": the fields then show a suggestion worked out from
  // today, which the static HTML cannot know.
  const [pickedIn, setPickedIn] = React.useState<string | null>(null);
  const [pickedOut, setPickedOut] = React.useState<string | null>(null);
  const [guests, setGuests] = React.useState(1);

  const checkIn = pickedIn ?? (today && shift(today, DEFAULT_LEAD_DAYS));
  const checkOut = pickedOut ?? (checkIn && shift(checkIn, DEFAULT_NIGHTS));
  const nights = checkIn && checkOut ? nightsBetween(checkIn, checkOut) : 0;

  function changeCheckIn(next: string) {
    setPickedIn(next);
    // Keep the length of the stay when the arrival moves past it.
    if (next && checkOut && nightsBetween(next, checkOut) < MIN_NIGHTS) {
      setPickedOut(shift(next, Math.max(nights, MIN_NIGHTS)));
    }
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const format = new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
      dateStyle: "long",
    });
    const text = t.message(
      format.format(fromIso(checkIn)),
      format.format(fromIso(checkOut)),
      nights,
      guests,
    );
    window.open(
      `${WHATSAPP_HREF}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

  const field =
    "flex min-w-0 flex-col gap-1 rounded-field border border-border bg-background px-4 py-3 transition-colors duration-200 focus-within:border-house-ink hover:border-house-ink/50 motion-reduce:transition-none";
  const label = "text-xs font-semibold tracking-[0.1em] uppercase";
  const dateInput =
    "h-7 w-full min-w-0 cursor-pointer bg-transparent text-base tabular-nums outline-none";
  const step =
    "inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-muted transition-colors duration-200 hover:bg-house-ink hover:text-house-shell disabled:pointer-events-none disabled:opacity-40 motion-reduce:transition-none";

  return (
    <form
      aria-label={t.form}
      data-slot="hero-booking"
      onSubmit={submit}
      className={cn(
        "grid gap-3 rounded-panel bg-house-sand p-4 text-house-ink sm:p-5",
        className,
      )}
    >
      <div className="grid gap-3 min-[360px]:grid-cols-2">
        <label className={field}>
          <span className={label}>{t.checkIn}</span>
          <input
            type="date"
            required
            min={today || undefined}
            value={checkIn}
            onChange={(event) => changeCheckIn(event.target.value)}
            className={dateInput}
          />
        </label>
        <label className={field}>
          <span className={label}>{t.checkOut}</span>
          <input
            type="date"
            required
            min={checkIn ? shift(checkIn, MIN_NIGHTS) : undefined}
            value={checkOut}
            onChange={(event) => setPickedOut(event.target.value)}
            className={dateInput}
          />
        </label>
      </div>

      <div
        role="group"
        aria-labelledby={id}
        className="flex items-center justify-between gap-4 rounded-field border border-border bg-background py-2 pr-2 pl-4"
      >
        <span id={id} className={label}>
          {t.guests}
        </span>
        <span className="flex items-center gap-2">
          <button
            type="button"
            aria-label={t.fewer}
            disabled={guests <= 1}
            onClick={() => setGuests((count) => count - 1)}
            className={step}
          >
            <Minus aria-hidden className="size-4" />
          </button>
          <output className="w-8 text-center text-lg tabular-nums">
            {guests}
          </output>
          <button
            type="button"
            aria-label={t.more}
            disabled={guests >= MAX_GUESTS}
            onClick={() => setGuests((count) => count + 1)}
            className={step}
          >
            <Plus aria-hidden className="size-4" />
          </button>
        </span>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-x-4 gap-y-3 pt-1">
        {stay.rates && (
          <p className="pl-1">
            <span className={cn(label, "block")}>
              {t.from(perLabel(stay, locale))}
            </span>
            <span className="mt-1 flex items-baseline gap-2">
              <span className="font-display text-4xl leading-none tracking-[-0.02em]">
                {euros(stay.rates.from, locale)}
              </span>
              <span className="text-sm">{t.perPerson}</span>
            </span>
          </p>
        )}
        <button
          type="submit"
          className={cn(
            buttonVariants({ variant: "clay" }),
            "h-14 grow cursor-pointer justify-start gap-3 rounded-full py-1.5 pr-5 pl-1.5 text-sm tracking-normal normal-case",
          )}
        >
          <span className="pill-disc">
            <Waves aria-hidden className="size-5" />
          </span>
          {t.submit}
          <span className="sr-only"> {t.newTab}</span>
        </button>
      </div>

      {/* Held open before hydration, so the card does not grow under the
          title when the dates arrive. */}
      <p
        aria-live="polite"
        className="min-h-[2lh] px-1 text-[0.8125rem] leading-snug text-pretty"
      >
        {nights >= MIN_NIGHTS && t.summary(nights, guests)}
      </p>
    </form>
  );
}
