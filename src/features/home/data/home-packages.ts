import type { Locale } from "@/lib/i18n/locale";

/** The icons a package's three facts can carry (mapped in PackagesList). */
export type FactIcon =
  | "house"
  | "waves"
  | "receipt"
  | "calendar"
  | "level"
  | "group"
  | "clock"
  | "star"
  | "video";

export type HomeFact = { icon: FactIcon; label: string };

/**
 * The two programmes as the home page presents them, in the house's own
 * words for the home page (the founder's handoff for this section). They
 * are not sold online: each row opens the programme's own page, with a
 * question to the team on WhatsApp beside it, the message already written.
 * Classic Longboard is the home page's name for the programme whose page
 * is Golden Lines.
 *
 * The Custom Surf row is built from `packages.ts`, with only its three
 * short facts written here.
 */
export const HOME_PROGRAMMES = {
  en: [
    {
      slug: "foundation",
      name: "The Foundation",
      subtitle: "Surf, Roots & Reset",
      summary:
        "A week to learn with a method, in small groups by level, close to local life and the rhythm of the bay.",
      facts: [
        { icon: "calendar", label: "7 nights" },
        { icon: "level", label: "Beginner & Inter." },
        { icon: "group", label: "Small groups" },
      ],
      note: "Upcoming dates · Direct inquiry",
      page: "/foundation",
      explore: "Explore The Foundation",
      cta: "Ask about dates",
      message: "Hello, I'd like to ask about the dates for The Foundation.",
    },
    {
      slug: "classic-longboard",
      name: "Classic Longboard",
      subtitle: "Trim, footwork & wave reading",
      summary:
        "Ten hours of classic longboard coaching in the bay: cross-stepping, trim, wave reading and personalized video analysis.",
      facts: [
        { icon: "clock", label: "5 × 2h lessons" },
        { icon: "star", label: "Inter. & Advanced" },
        { icon: "video", label: "Video analysis" },
      ],
      note: "Limited spots · Small lineup group",
      page: "/golden-lines",
      explore: "Explore Classic Longboard",
      cta: "Ask about editions",
      message:
        "Hello, I'd like to ask about the next Classic Longboard editions.",
    },
  ],
  fr: [
    {
      slug: "foundation",
      name: "The Foundation",
      subtitle: "Surf, Roots & Reset",
      summary:
        "Une semaine pour apprendre avec une méthode, en petits groupes par niveau, au plus près de la vie locale et du rythme de la baie.",
      facts: [
        { icon: "calendar", label: "7 nuits" },
        { icon: "level", label: "Débutant & inter." },
        { icon: "group", label: "Petits groupes" },
      ],
      note: "Prochaines dates · Demande directe",
      page: "/foundation",
      explore: "Découvrir The Foundation",
      cta: "Demander les dates",
      message: "Bonjour, j'aimerais connaître les dates de The Foundation.",
    },
    {
      slug: "classic-longboard",
      name: "Classic Longboard",
      subtitle: "Trim, footwork & lecture de vague",
      summary:
        "Dix heures de coaching longboard classique dans la baie : cross-step, trim, lecture de vague et analyse vidéo personnalisée.",
      facts: [
        { icon: "clock", label: "5 × 2 h de cours" },
        { icon: "star", label: "Inter. & avancé" },
        { icon: "video", label: "Analyse vidéo" },
      ],
      note: "Places limitées · Petit groupe au line-up",
      page: "/golden-lines",
      explore: "Découvrir Classic Longboard",
      cta: "Demander les éditions",
      message:
        "Bonjour, j'aimerais en savoir plus sur les prochaines éditions Classic Longboard.",
    },
  ],
} as const satisfies Record<
  Locale,
  readonly {
    slug: string;
    name: string;
    subtitle: string;
    summary: string;
    facts: readonly HomeFact[];
    note: string;
    /** The programme's own page, which the row's main button opens. */
    page: string;
    explore: string;
    /** The quieter way in beside it: a question on WhatsApp. */
    cta: string;
    message: string;
  }[]
>;

/** Custom Surf's three facts on the home page, from its own facts. */
export const CUSTOM_SURF_FACTS = {
  en: [
    { icon: "house", label: "Original Stay base" },
    { icon: "waves", label: "Surf you choose" },
    { icon: "receipt", label: "Activities billed apart" },
  ],
  fr: [
    { icon: "house", label: "Base Original Stay" },
    { icon: "waves", label: "Surf à la carte" },
    { icon: "receipt", label: "Activités facturées à part" },
  ],
} as const satisfies Record<Locale, readonly HomeFact[]>;
