import { Waves } from "lucide-react";
import Link from "next/link";

import {
  HeroVideo,
  type HeroVideoSource,
} from "@/components/shared/hero-video";
import { buttonVariants } from "@/components/ui/button";
import { localizeHref, type Locale } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils/cn";

/** The title in two lines; the second closes on the words set in colour. */
const COPY = {
  en: {
    title: ["The Atlantic Home", "for ", "Wave Seekers."],
    lead: "The first surf house in Imsouane, open since 2012. A stay by the ocean, with surf experiences you can choose.",
    button: "Explore your stay",
    place: "Imsouane Bay, Morocco",
  },
  fr: {
    title: ["Ta maison atlantique", "au rythme ", "des vagues."],
    lead: "La première surf house d'Imsouane, ouverte depuis 2012. Un séjour près de l'océan, avec les expériences surf que tu choisis.",
    button: "Découvrir ton séjour",
    place: "Baie d'Imsouane, Maroc",
  },
} as const;

/**
 * The home hero: the bay full bleed, and along its foot the title.
 *
 * From lg (where the screen is tall enough, `hero-pin`) the hero is pinned
 * while the page rises over it.
 */
export function HomeHero({
  locale,
  sources,
  poster,
}: {
  locale: Locale;
  sources: HeroVideoSource[];
  poster: string;
}) {
  const t = COPY[locale];
  const [first, second, accent] = t.title;

  return (
    <section
      id="hero"
      className="home-hero relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-house-deep text-house-shell hero-pin:sticky hero-pin:top-0 hero-pin:h-svh"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-svh overflow-hidden lg:h-full"
      >
        <HeroVideo
          sources={sources}
          poster={poster}
          className="hero-footage absolute inset-0 size-full object-cover"
        />
        <div className="hero-scrim absolute inset-0" />
        {/* Deepens as the page rises over the pinned hero. */}
        <div className="hero-dusk absolute inset-0 bg-house-deep opacity-0" />
      </div>

      <div className="hero-copy page-wrap pb-12 lg:pt-28 lg:pb-[clamp(2rem,5vh,3.5rem)]">
        <div className="flex flex-col justify-end pt-24 lg:pt-0">
          <h1 className="font-display text-[clamp(2.5rem,5.5vw,5.25rem)] leading-[1.02] tracking-[-0.03em]">
            <span className="sr-only">Imsouane Surf House — </span>
            <span className="block">{first} </span>
            <span className="block">
              {second}
              <span className="text-house-terracotta-light">{accent}</span>
            </span>
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-pretty">
            {t.lead}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={localizeHref("/original-stay", locale)}
              className={cn(
                buttonVariants({ variant: "shellOutline" }),
                "h-14 gap-3 rounded-full border bg-house-deep/30 py-1.5 pr-6 pl-1.5 text-sm tracking-normal normal-case",
              )}
            >
              <span className="pill-disc bg-house-shell/20">
                <Waves aria-hidden className="size-5" />
              </span>
              {t.button}
            </Link>
            <p className="text-sm">{t.place}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
