import type { Metadata } from "next";

import { ArrowRight } from "lucide-react";

import { BookButton } from "@/features/booking/components/book-button";
import { HouseRooms } from "@/features/house/components/house-rooms";
import { LivingSection } from "@/features/house/components/living-section";
import { RooftopSection } from "@/features/house/components/rooftop-section";
import { ORIGINAL_STAY_CLOSING } from "@/features/packages/components/original-stay-package";
import {
  PILL,
  PackageClose,
} from "@/features/packages/components/package-chapters";
import { OtherPackagesSection } from "@/features/packages/components/other-packages-section";
import { packageBySlug } from "@/features/packages/data/packages";
import { asLocale, localeAlternates, localizeHref } from "@/lib/i18n/locale";
import { openGraphFor } from "@/lib/i18n/metadata";

type Props = { params: Promise<{ lang: string }> };

const META = {
  en: {
    title: "The House — Rooms & Rooftop over Imsouane Bay",
    description:
      "Sea-facing rooms, a rooftop over the bay and the living space where the week happens: the surf house behind the surfing, in Imsouane, Morocco.",
  },
  fr: {
    title: "La House — Chambres et toit-terrasse sur la baie d'Imsouane",
    description:
      "Des chambres face à la mer, un toit-terrasse sur la baie et l'espace de vie où se passe la semaine : la maison derrière le surf, à Imsouane, au Maroc.",
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).lang);
  return {
    ...META[locale],
    alternates: localeAlternates("/house", locale),
    openGraph: openGraphFor("/house", locale, "/og/house.jpg"),
  };
}

/**
 * The House: the rooms first, as an index the reader can filter, then the
 * rooftop and the living space around them, and the close that books the
 * stay every room comes with (The Original Stay).
 */
export default async function HousePage({ params }: Props) {
  const locale = asLocale((await params).lang);
  const stay = packageBySlug("original-stay", locale);
  const closing = ORIGINAL_STAY_CLOSING[locale];

  return (
    <main id="main" className="flex flex-1 flex-col">
      <HouseRooms locale={locale} />
      <RooftopSection locale={locale} />
      <LivingSection locale={locale} />
      <PackageClose
        id="ask"
        heading={closing.heading}
        body={closing.body}
        action={
          <BookButton packageSlug={stay.slug} variant="sand" className={PILL}>
            <span className="pill-disc">
              <ArrowRight aria-hidden className="size-5" />
            </span>
            {stay.bookLabel}
          </BookButton>
        }
        secondary={{
          href: localizeHref("/original-stay", locale),
          label: stay.title,
        }}
        asideTitle={closing.whatsapp}
        locale={locale}
      />
      <OtherPackagesSection current="" ground="shell" locale={locale} />
    </main>
  );
}
