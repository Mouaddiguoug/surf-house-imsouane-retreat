import { Sunrise, Sunset, Users } from "lucide-react";

import { EveningBand } from "@/features/packages/components/package-chapters";
import type { Locale } from "@/lib/i18n/locale";

/** What the roof is actually used for, across a day. */
const COPY = {
  en: {
    uses: [
      {
        title: "Yoga at first light",
        body: "Mats go down facing the water before the wind gets up. Dynamic in the morning, restorative once the boards are rinsed.",
      },
      {
        title: "Video review after dinner",
        body: "The screen comes out on the low benches and the day gets replayed — the take-off you rushed, the line you should have taken.",
      },
      {
        title: "The long evenings",
        body: "Mint tea on the mosaic table, the port lights coming on below, and the argument about whether tomorrow is a dawn patrol.",
      },
    ],
    alt: "The rooftop terrace at dawn: two people on yoga mats facing the bay, low cushioned benches and a mosaic tea table, with the village rooftops and the ocean beyond.",
    title: "The rooftop",
    subtitle: "Two floors above the bay, where most of the week actually happens.",
    body: "The roof looks straight over the village to the point. It is the yoga deck at seven, the shade at two, and the place everyone ends up after dinner — mats rolled back, cushions pulled round, the swell forecast open on somebody's phone.",
  },
  fr: {
    uses: [
      {
        title: "Le yoga aux premières lueurs",
        body: "Les tapis se déroulent face à l'eau avant que le vent ne se lève. Dynamique le matin, réparateur une fois les planches rincées.",
      },
      {
        title: "La vidéo après le dîner",
        body: "L'écran s'installe sur les banquettes basses et la journée repasse — le take-off précipité, la ligne que tu aurais dû prendre.",
      },
      {
        title: "Les longues soirées",
        body: "Thé à la menthe sur la table en mosaïque, les lumières du port qui s'allument en contrebas, et le débat pour savoir si demain, c'est dawn patrol.",
      },
    ],
    alt: "Le toit-terrasse à l'aube : deux personnes sur des tapis de yoga face à la baie, des banquettes basses et une table à thé en mosaïque, les toits du village et l'océan au-delà.",
    title: "Le toit-terrasse",
    subtitle: "Deux étages au-dessus de la baie, là où se passe l'essentiel de la semaine.",
    body: "Le toit donne droit sur le village et la pointe. C'est le deck de yoga à sept heures, l'ombre à quatorze heures, et l'endroit où tout le monde finit après le dîner — tapis roulés, coussins rapprochés, les prévisions de houle ouvertes sur le téléphone de quelqu'un.",
  },
} as const satisfies Record<Locale, unknown>;

const ICONS = [Sunrise, Users, Sunset];

/**
 * The rooftop, as the package pages' evening band: the roof full width
 * under a deep scrim, the line about it and the paragraph along its foot.
 * What it is used for across a day follows on the page ground, as three
 * ruled columns with an icon each.
 */
export function RooftopSection({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  return (
    <>
      <EveningBand
        id="the-rooftop"
        src="/assets/rooftop.JPG"
        alt={t.alt}
        title={t.subtitle}
        body={[t.body]}
      />
      <section aria-label={t.title} className="page-section pt-12 md:pt-16">
        <ul className="page-wrap grid gap-x-10 gap-y-8 border-house-ink/15 sm:grid-cols-3">
          {t.uses.map(({ title, body }, index) => {
            const Icon = ICONS[index]!;
            return (
              <li key={title} className="border-t border-house-ink/15 pt-6">
                <Icon aria-hidden className="size-5 text-house-terracotta" strokeWidth={1.5} />
                <h3 className="mt-4 font-display text-[clamp(1.5rem,2.2vw,2rem)] leading-[1.05] tracking-[-0.02em]">
                  {title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-pretty text-house-muted">
                  {body}
                </p>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
