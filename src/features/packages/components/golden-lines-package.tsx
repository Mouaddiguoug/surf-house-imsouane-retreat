import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";

import { WHATSAPP_HREF } from "@/components/shared/contact-channels";
import { buttonVariants } from "@/components/ui/button";
import { HOME_PROGRAMMES } from "@/features/home/data/home-packages";
import {
  ArchChapter,
  FramedChapter,
  HeroSheet,
  MottoBand,
  PILL,
  PackageClose,
  PackagePageHero,
  PlaceWindow,
} from "@/features/packages/components/package-chapters";
import { packageBySlug } from "@/features/packages/data/packages";
import { localizeHref, type Locale } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils/cn";

/**
 * The moves the programme is built around, in the order they are learned.
 * Surf vocabulary, the same in both languages.
 */
const GOALS = ["Trim", "Cross-step", "Hang five", "Hang ten"];

const COPY = {
  en: {
    lede: "Imsouane is a long, patient right — the wave the log was designed for. Golden Lines is the House's longboard programme in the making: grace over power, the walk to the nose, and the flow that holds a whole ride together. Longboard is a discipline, not a level.",
    style: {
      eyebrow: "The idea · Style",
      title: "Style you can see",
      body: "On a log, style is the whole point, and style cannot be corrected from the inside — you have to see it. The stance, the trim, the moment you look down, the step that came half a beat late: watching your own rides is how the programme is meant to work on them.",
      alt: "A longboarder trimming along the face of a green wave at Imsouane, with the rest of the group waiting in the line-up behind.",
    },
    footwork: {
      eyebrow: "The idea · Footwork",
      title: "The footwork, on dry land",
      body: "On a surf skate a movement can be repeated a hundred times in an hour, and the ocean is not deciding when you get another go. Trim, then the cross-step, then the walk — so the dance is already in the legs by the time you carry the board down to the point.",
      alt: "A surfer cross-stepping along a surf skate on a concrete ramp outside the house, watched by the rest of the group.",
    },
    board: {
      eyebrow: "The idea · The board",
      title: "Where the longboard came from",
      body: "What a single fin actually does, and how an outline dictates the way a board behaves under you. Not history for its own sake: knowing why the board wants what it wants is what turns a lucky nose ride into one you can repeat.",
      alt: "The group on the sand with their longboards before a session, listening to a coach read the bay.",
    },
    closing: {
      heading: "Interested in Golden Lines?",
      body: "The programme's details and editions are still being confirmed. Write to us and we'll tell you where things stand.",
      whatsapp: "A question? WhatsApp",
    },
  },
  fr: {
    lede: "Imsouane est une droite longue et patiente — la vague pour laquelle le longboard a été dessiné. Golden Lines est le programme longboard de la House en préparation : la grâce plutôt que la puissance, la marche jusqu'au nose, et le flow qui tient toute une vague. Le longboard est une discipline, pas un niveau.",
    style: {
      eyebrow: "L'idée · Le style",
      title: "Un style qui se voit",
      body: "En longboard, le style est tout, et le style ne se corrige pas de l'intérieur — il faut le voir. La posture, le trim, le moment où tu baisses les yeux, le pas qui arrive une demi-seconde trop tard : regarder tes propres vagues, c'est ainsi que le programme veut les travailler.",
      alt: "Un longboarder en trim sur la face d'une vague verte à Imsouane, le reste du groupe attendant au line-up derrière.",
    },
    footwork: {
      eyebrow: "L'idée · Les pieds",
      title: "Le jeu de pieds, sur la terre ferme",
      body: "Sur un surfskate, un mouvement se répète cent fois en une heure, et ce n'est pas l'océan qui décide quand tu as droit à un nouvel essai. Le trim, puis le cross-step, puis la marche — pour que la danse soit déjà dans les jambes quand tu descends la planche jusqu'à la pointe.",
      alt: "Un surfeur en cross-step sur un surfskate, sur une rampe en béton devant la maison, sous le regard du groupe.",
    },
    board: {
      eyebrow: "L'idée · La planche",
      title: "D'où vient le longboard",
      body: "Ce que fait réellement une simple dérive, et comment un outline dicte le comportement d'une planche sous tes pieds. Pas de l'histoire pour l'histoire : comprendre ce que veut la planche, c'est ce qui transforme un nose ride chanceux en un nose ride que tu peux refaire.",
      alt: "Le groupe sur le sable avec ses longboards avant une session, à l'écoute d'un coach qui lit la baie.",
    },
    closing: {
      heading: "Golden Lines t'intéresse ?",
      body: "Les modalités et les éditions du programme restent à confirmer. Écris-nous et on te dira où on en est.",
      whatsapp: "Une question ? WhatsApp",
    },
  },
} as const satisfies Record<Locale, unknown>;

/** The few words the page says itself, around the programme's copy. */
const UI = {
  en: {
    facts: "The programme at a glance",
    motto: "Longboard is a discipline, not a level.",
    goals: "The moves, in the order they're learned",
    whatsapp: " (WhatsApp, opens in a new tab)",
  },
  fr: {
    facts: "Le programme en bref",
    motto: "Le longboard est une discipline, pas un niveau.",
    goals: "Les gestes, dans l'ordre où on les apprend",
    whatsapp: " (WhatsApp, s'ouvre dans un nouvel onglet)",
  },
} as const satisfies Record<Locale, unknown>;

type Props = { locale: Locale };

/**
 * A heading in two lines: at its comma where it has one ("The footwork," /
 * "on dry land"), otherwise by its words in half ("Style you" / "can see").
 */
function halves(text: string): [string, string] {
  const comma = text.indexOf(", ");
  if (comma > 0) return [text.slice(0, comma + 1), text.slice(comma + 2)];
  const words = text.split(" ");
  const cut = Math.ceil(words.length / 2);
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}

/** A WhatsApp chat with the house, the home page's question already written. */
function askHref(locale: Locale) {
  const message = HOME_PROGRAMMES[locale].find(
    (programme) => programme.page === "/golden-lines",
  )!.message;
  return `${WHATSAPP_HREF}?text=${encodeURIComponent(message)}`;
}

/** The way in, hero and close alike: a question on WhatsApp, as a pill. */
function AskPill({ locale, onInk = false }: Props & { onInk?: boolean }) {
  const pkg = packageBySlug("golden-lines", locale);
  return (
    <a
      href={askHref(locale)}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        buttonVariants({ variant: onInk ? "sand" : "shellOutline" }),
        PILL,
        !onInk && "border bg-house-deep/30",
      )}
    >
      <span className={cn("pill-disc", !onInk && "bg-house-shell/20")}>
        <MessageCircle aria-hidden className="size-5" />
      </span>
      {pkg.bookLabel}
      <span className="sr-only">{UI[locale].whatsapp}</span>
    </a>
  );
}

/**
 * The footwork, in the framed arch: the surf skate held on screen while the
 * column scrolls, and under it the four moves as ruled, numbered columns,
 * in the order they are learned.
 */
function FootworkChapter({ locale }: Props) {
  const t = COPY[locale].footwork;
  const ui = UI[locale];
  return (
    <FramedChapter
      id="footwork"
      image={{ src: "/assets/skateboard.JPG", alt: t.alt }}
      caption={t.eyebrow}
      heading={halves(t.title)}
      body={[t.body]}
    >
      <h3 className="text-xs font-semibold tracking-[0.24em] text-house-muted uppercase">
        {ui.goals}
      </h3>
      <ol className="mt-5 grid grid-cols-2 border-y border-border sm:grid-cols-4">
        {GOALS.map((goal, i) => (
          <li
            key={goal}
            className="flex flex-col gap-3 px-4 py-6 not-first:border-l not-first:border-border max-sm:[&:nth-child(3)]:border-l-0 max-sm:[&:nth-child(n+3)]:border-t"
          >
            <span
              aria-hidden
              className="font-display text-3xl leading-none text-house-terracotta tabular-nums"
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span lang="en" className="font-display text-2xl leading-[1.05] tracking-[-0.02em]">
              {goal}
            </span>
          </li>
        ))}
      </ol>
    </FramedChapter>
  );
}

/**
 * Golden Lines, the House's longboard programme (the home page's Classic
 * Longboard), as its own page in the home page's language.
 *
 * The hero is pinned and the rest is one sand sheet rising over it. The
 * page keeps the programme's three ideas (see your style, drill the
 * footwork on land, know your board) but no timetable: the details and
 * editions are still being confirmed, so nothing here is a schedule, a
 * coaching commitment or a date, and every way in is a question on
 * WhatsApp. `children` closes the sheet.
 */
export function GoldenLinesPackage({
  locale = "en",
  children,
}: {
  locale?: Locale;
  children?: ReactNode;
}) {
  const pkg = packageBySlug("golden-lines", locale);
  const t = COPY[locale];
  const ui = UI[locale];
  const secondary = {
    href: localizeHref(pkg.secondary.href, locale),
    label: pkg.secondary.label,
  };

  return (
    <>
      <PackagePageHero
        id="golden-lines"
        image={pkg.image}
        imagePosition={pkg.imagePosition}
        lines={[pkg.title, pkg.subtitle]}
        lede={t.lede}
        action={<AskPill locale={locale} />}
        secondary={secondary}
        facts={pkg.facts}
        factsLabel={ui.facts}
      />
      <HeroSheet>
        <ArchChapter
          id="style"
          lines={halves(t.style.title)}
          body={[t.style.body]}
          image={{
            src: "/assets/video_analysis.JPG",
            alt: t.style.alt,
            position: "45% 50%",
          }}
        />
        <MottoBand line={ui.motto} caption={pkg.title} />
        <FootworkChapter locale={locale} />
        <PlaceWindow
          id="the-board"
          src="/assets/evening_theory.jpg"
          alt={t.board.alt}
          eyebrow={t.board.eyebrow}
          title={t.board.title}
          body={[t.board.body]}
        />
        <PackageClose
          id="ask"
          heading={t.closing.heading}
          body={[t.closing.body]}
          action={<AskPill locale={locale} onInk />}
          secondary={secondary}
          asideTitle={t.closing.whatsapp}
          locale={locale}
        />
        {children}
      </HeroSheet>
    </>
  );
}
