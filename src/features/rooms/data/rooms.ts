import type { Locale } from "@/lib/i18n/locale";

/**
 * The House's six rooms, as the home page's rail shows them.
 *
 * Every line here is either the room's own name or something the site
 * already says about that kind of room (the studio's kitchenette and sea
 * window from /house, the apartment's living room). Where a fact is not known yet the field is left out, and the card
 * simply does not print it — so filling one in is the whole job:
 *
 * - `sleeps` and `size` (m²) print as the facts line, "2 sleeps · 18 m²".
 *   The two doubles are named by their spot alone, with "Double room" in
 *   `detail`, so every name fits one line; add it back to a filled-in
 *   facts line if it matters.
 * - `from` is a price in euros; `per` says what it buys.
 *
 * TO CONFIRM WITH THE HOUSE: the photographs below are matched to rooms by
 * what they show (a double with a balcony, a double under the mural, a room
 * with a sofa corner, two single beds). Only the studio and the apartment
 * are certain; the house should check the other four.
 */
export type Room = {
  slug: string;
  name: Record<Locale, string>;
  kind: "private" | "shared";
  image: { src: string; position?: string; alt: Record<Locale, string> };
  /** What the room is, in the absence of a measured fact line. */
  detail: Record<Locale, string>;
  line: Record<Locale, string>;
  sleeps?: number;
  size?: number;
  from?: number;
  per?: Record<Locale, string>;
};

export const ROOMS: Room[] = [
  {
    slug: "cathedral-point",
    name: { en: "Cathedral Point", fr: "Cathedral Point" },
    kind: "private",
    image: {
      src: "/assets/book-a-stay/2.jpg",
      position: "40% 50%",
      alt: {
        en: "A double bed in warm evening light, the glass door beside it open onto a balcony over the village rooftops.",
        fr: "Un lit double dans la lumière chaude du soir, la porte vitrée à côté ouverte sur un balcon au-dessus des toits du village.",
      },
    },
    detail: { en: "Double room · balcony", fr: "Chambre double · balcon" },
    line: {
      en: "Named for the point, a short walk along the bay",
      fr: "Nommée d'après la pointe, à quelques pas le long de la baie",
    },
  },
  {
    slug: "magic-bay",
    name: { en: "Magic Bay", fr: "Magic Bay" },
    kind: "private",
    image: {
      src: "/assets/book-a-stay/1.jpg",
      alt: {
        en: "A made double bed under a painted mural of palm leaves and a straw hat, sheer curtains over a wide window.",
        fr: "Un lit double fait sous une fresque de feuilles de palmier et un chapeau de paille, des voilages sur une large fenêtre.",
      },
    },
    detail: { en: "Double room · painted wall", fr: "Chambre double · mur peint" },
    line: {
      en: "Named for the bay the house looks over",
      fr: "Nommée d'après la baie que la maison surplombe",
    },
  },
  {
    slug: "apartment",
    name: { en: "Apartment", fr: "Appartement" },
    kind: "private",
    image: {
      src: "/assets/living_room.JPG",
      alt: {
        en: "An apartment living room: a grey corner sofa and wooden coffee table, a dining table and chairs, and the bedroom visible through a wide arch.",
        fr: "Le salon d'un appartement : un canapé d'angle gris et une table basse en bois, une table et des chaises, et la chambre visible par une large arche.",
      },
    },
    detail: { en: "Living room · kitchen corner", fr: "Salon · coin cuisine" },
    line: {
      en: "Its own living room, with the bedroom through the arch",
      fr: "Son propre salon, la chambre derrière l'arche",
    },
  },
  {
    slug: "studio",
    name: { en: "Studio", fr: "Studio" },
    kind: "private",
    image: {
      src: "/assets/bedroom_2.JPG",
      position: "60% 50%",
      alt: {
        en: "A bright white studio: the bed beside a floor-to-ceiling window onto the sea, and a kitchenette with a gas hob along the near wall.",
        fr: "Un studio blanc et lumineux : le lit à côté d'une baie vitrée sur la mer, et une kitchenette avec plaque au gaz le long du mur.",
      },
    },
    detail: { en: "Sea window · kitchenette", fr: "Baie sur la mer · kitchenette" },
    line: {
      en: "For the coffee you want before anyone else is up",
      fr: "Pour le café que tu veux avant que tout le monde soit levé",
    },
  },
  {
    slug: "suite-clementine",
    name: { en: "Suite Clementine", fr: "Suite Clémentine" },
    kind: "private",
    image: {
      src: "/assets/book-a-stay/4.jpg",
      alt: {
        en: "Single beds made up in white in a bright room, a low wooden table between them and the window open to the light.",
        fr: "Des lits simples faits en blanc dans une pièce lumineuse, une table basse en bois entre eux et la fenêtre ouverte sur la lumière.",
      },
    },
    detail: { en: "Suite · sitting corner", fr: "Suite · coin salon" },
    line: {
      en: "The House's suite, with room to spread out",
      fr: "La suite de la maison, avec de la place pour s'étaler",
    },
  },
  {
    slug: "dorm",
    name: { en: "Dorm", fr: "Dortoir" },
    kind: "shared",
    image: {
      src: "/assets/book-a-stay/5.jpg",
      alt: {
        en: "A sitting corner with orange-patterned cushions, a guitar and a carved surfboard against the wall, under a bright window.",
        fr: "Un coin salon aux coussins à motifs orange, une guitare et une planche sculptée contre le mur, sous une fenêtre lumineuse.",
      },
    },
    detail: { en: "Shared · a bed of your own", fr: "Partagé · ton propre lit" },
    line: {
      en: "The easiest way to meet the people you'll surf with",
      fr: "Le plus simple pour rencontrer ceux avec qui tu surferas",
    },
  },
];
