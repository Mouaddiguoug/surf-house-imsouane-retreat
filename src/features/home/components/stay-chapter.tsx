import {
  ArrowRight,
  BedDouble,
  Coffee,
  Plus,
  UtensilsCrossed,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { RoomsToggle } from "@/features/home/components/stay-rooms";
import { packageBySlug } from "@/features/packages/data/packages";
import type { Locale } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils/cn";

const COPY = {
  en: {
    chips: ["Accommodation", "Breakfast", "Dinner", "Optional activities"],
    chipsLabel: "What the stay includes",
    subtitle:
      "Your room, daily breakfast and dinner at the house, with the freedom to add surf lessons, board rental, yoga and other activities as you wish.",
    alt: "A private room at the house: a made double bed, a painted mural along one wall, and light coming through the curtains from the sea-facing window.",
    choose: "Choose your stay",
  },
  fr: {
    chips: ["Hébergement", "Petit-déjeuner", "Dîner", "Activités en option"],
    chipsLabel: "Ce que comprend le séjour",
    subtitle:
      "Ta chambre, le petit-déjeuner et le dîner chaque jour à la maison, avec la liberté d'ajouter des cours de surf, la location de planche, du yoga et d'autres activités selon tes envies.",
    alt: "Une chambre privée de la maison : un grand lit fait, une fresque peinte sur un mur et la lumière qui filtre par les rideaux de la fenêtre côté mer.",
    choose: "Choisir ton séjour",
  },
} as const satisfies Record<Locale, unknown>;

/** One icon per chip, in the order of `chips`. The last is the optional one. */
const CHIP_ICONS = [BedDouble, Coffee, UtensilsCrossed, Plus] as const;

/**
 * The Original Stay, as the first section under the hero.
 *
 * Two columns on a wide screen, as the section was laid out before it was
 * simplified: the name and its promise at the top of the left column, the
 * sentence and the way in at its foot, and a room in an arch on the
 * right, as tall as the column. On a phone they stack: the name, the
 * arch, then the sentence and the button.
 */
export function StayChapter({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const stay = packageBySlug("original-stay", locale);

  return (
    <section
      id="original-stay"
      aria-labelledby="original-stay-title"
      className="page-section"
    >
      <div className="stay-grid page-wrap">
        <h2
          id="original-stay-title"
          className="[grid-area:head] font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.92] tracking-[-0.035em] text-balance"
        >
          <span className="block">{stay.title}</span>
          <span className="block text-house-terracotta">{stay.subtitle}</span>
        </h2>

        <div className="[grid-area:detail] lg:self-end">
          {/* What the stay is made of. The three included things are solid;
              the activities, which are optional and billed apart, are
              dashed. */}
          <ul aria-label={t.chipsLabel} className="mb-7 flex flex-wrap gap-2.5">
            {t.chips.map((chip, i) => {
              const Icon = CHIP_ICONS[i];
              const optional = i === t.chips.length - 1;
              return (
                <li
                  key={chip}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-full border pr-4 pl-3 text-sm",
                    optional
                      ? "border-dashed border-house-ink/35 text-house-muted"
                      : "border-house-ink/15 bg-house-sand",
                  )}
                >
                  <Icon
                    aria-hidden
                    className={cn(
                      "size-4",
                      optional ? "text-house-muted" : "text-house-terracotta",
                    )}
                    strokeWidth={1.75}
                  />
                  {chip}
                </li>
              );
            })}
          </ul>
          <p className="max-w-[32rem] text-lg leading-relaxed text-pretty text-house-muted lg:text-xl">
            {t.subtitle}
          </p>
          {/* The way to the stay's page, and beside it the rooms, which
              open straight under this section (StayRooms). */}
          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Link
              href={stay.href}
              className={cn(
                buttonVariants({ variant: "clay" }),
                "h-14 gap-3 rounded-full py-1.5 pr-6 pl-1.5 text-sm tracking-normal normal-case",
              )}
            >
              <span className="pill-disc">
                <ArrowRight aria-hidden className="size-5" />
              </span>
              {stay.cta}
            </Link>
            <RoomsToggle>{t.choose}</RoomsToggle>
          </div>
        </div>

        <div className="stay-arch [grid-area:media] relative bg-house-sand">
          <Image
            src="/assets/book_a_stay_1.JPG"
            alt={t.alt}
            fill
            sizes="(min-width: 1024px) 40vw, 90vw"
            style={{ objectPosition: "42% 50%" }}
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
