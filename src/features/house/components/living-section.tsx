import { Coffee, Laptop, Sofa } from "lucide-react";

import { FramedChapter } from "@/features/packages/components/package-chapters";
import type { Locale } from "@/lib/i18n/locale";

const COPY = {
  en: {
    space: [
      {
        title: "Somewhere to collapse",
        body: "A corner sofa and a low table, an arch away from the bed. The obvious place to be while your shoulders remember the morning.",
      },
      {
        title: "A table you can work at",
        body: "A proper desk height table and chairs, not a laptop balanced on your knees. The Wi-Fi holds a call.",
      },
      {
        title: "Your own kitchen corner",
        body: "Hob, sink and counter for breakfast before dawn patrol, or for the nights you would rather not be sociable.",
      },
    ],
    title: "The living space",
    subtitle: "Room to land, for the stays that run longer than a week.",
    body: "Each apartment opens into its own living room — sofa, table, kitchen corner — with the bedroom through the arch. It is the part of the house that makes a fortnight work as easily as a weekend, and the reason the Original Stay suits people who stay a little longer than they planned.",
    alt: "An apartment living room: a grey corner sofa and wooden coffee table, a dining table and chairs, a woven palm pendant lamp, and the bedroom visible through a wide arch.",
  },
  fr: {
    space: [
      {
        title: "De quoi s'effondrer",
        body: "Un canapé d'angle et une table basse, à une arche du lit. L'endroit idéal pendant que tes épaules se souviennent de la matinée.",
      },
      {
        title: "Une vraie table pour travailler",
        body: "Une table à hauteur de bureau et des chaises, pas un ordinateur en équilibre sur les genoux. Le Wi-Fi tient un appel.",
      },
      {
        title: "Ton coin cuisine",
        body: "Plaque, évier et plan de travail pour le petit-déjeuner avant la dawn patrol, ou pour les soirs où tu préfères rester tranquille.",
      },
    ],
    title: "L'espace de vie",
    subtitle: "De la place pour se poser, pour les séjours qui durent plus d'une semaine.",
    body: "Chaque appartement s'ouvre sur son propre salon — canapé, table, coin cuisine — avec la chambre derrière l'arche. C'est la partie de la maison qui rend une quinzaine aussi simple qu'un week-end, et la raison pour laquelle The Original Stay convient à ceux qui restent un peu plus longtemps que prévu.",
    alt: "Le salon d'un appartement : un canapé d'angle gris et une table basse en bois, une table à manger et des chaises, une suspension en palmier tressé, et la chambre visible par une large arche.",
  },
} as const satisfies Record<Locale, unknown>;

const ICONS = [Sofa, Laptop, Coffee];

/**
 * The living space, in the framed arch: the apartment's living room held
 * on screen while the column beside it scrolls, the heading's last word on
 * terracotta, then what the space is for, as ruled rows with an icon each.
 */
export function LivingSection({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const words = t.title.split(" ");
  return (
    <FramedChapter
      id="the-living-space"
      image={{ src: "/assets/living_room.JPG", alt: t.alt }}
      caption={t.title}
      heading={[words.slice(0, -1).join(" "), words.at(-1)!]}
      body={[t.subtitle, t.body]}
    >
      <ul className="border-t border-house-ink/15">
        {t.space.map(({ title, body }, index) => {
          const Icon = ICONS[index]!;
          return (
            <li
              key={title}
              className="grid grid-cols-[auto_1fr] gap-x-5 border-b border-house-ink/15 py-6"
            >
              <Icon aria-hidden className="mt-1 size-5 text-house-terracotta" strokeWidth={1.5} />
              <div>
                <h3 className="font-display text-2xl leading-[1.1] tracking-[-0.02em]">
                  {title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-pretty text-house-muted">
                  {body}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </FramedChapter>
  );
}
