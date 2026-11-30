import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MapPin,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import {
  WHATSAPP_HREF,
  contactChannels,
} from "@/components/shared/contact-channels";
import { buttonVariants } from "@/components/ui/button";
import {
  PackagesList,
  type PackageItem,
} from "@/features/home/components/packages-list";
import { FAQ } from "@/features/home/data/faq";
import {
  CUSTOM_SURF_FACTS,
  HOME_PROGRAMMES,
} from "@/features/home/data/home-packages";
import { BookButton } from "@/features/booking/components/book-button";
import {
  PACKAGE_UI,
  euros,
  perLabel,
} from "@/features/packages/data/package-ui";
import { packageBySlug } from "@/features/packages/data/packages";
import { ReviewStage } from "@/features/reviews/components/review-stage";
import {
  PLATFORMS,
  REVIEWS_ROW_ONE,
  REVIEWS_ROW_TWO,
} from "@/features/reviews/data/reviews";
import { localizeHref, type Locale } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils/cn";

/*
 * The page's spatial rules, in one place.
 *
 * Every chapter sits on the same 1280px column (`page-wrap`) and starts at
 * its left edge; nothing is indented off it. A chapter opens with either a
 * colour band (02, 03, 05) or a number-and-heading (04, 06, 07), and the
 * content under either starts the same distance below. Inside a chapter the
 * columns are 7:5 — the photograph wide, the words narrow — so the eye
 * learns one grid and every chapter reuses it.
 */

/**
 * Every word on the page, in both languages. The French is the V1.5
 * handoff's own (HOMEPAGE_FR_EN.md and MICROCOPY_FR_EN.csv) where it supplies
 * a line, and written to match it — in "tu" — where it does not.
 */
const COPY = {
  en: {
    paths: ["Stay", "Surf", "Already Booked"],
    place: {
      band: "The place comes first.",
      title: "The Place. The People. The Ocean.",
      lead: "Discover Imsouane through its coastline, its village and the people who call it home.",
      link: "Discover the place",
      alt: "The point at Imsouane from the cliff path, the village and the harbour wall on the far headland across grey water.",
      waveAlt:
        "A surfer riding the long right-hander at Imsouane at dusk while another sits on a board waiting, the water flat and silver in front.",
      peopleAlt:
        "A dozen guests gathered and smiling at the house's front door in the evening, between two painted surfboards, one reading Imsouane Surf House.",
      oceanAlt:
        "A surfer carrying a longboard out through the shallows between dark rocks, lines of swell breaking white across the bay behind.",
      words: ["The Place.", "The People.", "The Ocean."],
    },
    surf: {
      band: "A conversation with the ocean.",
      bandParts: ["A ", "conversation", " with the ocean."],
      lead: "Accommodation and half-board at the House. Academy activities are optional and billed separately.",
      // The home cards' own photographs; each package page keeps its own.
      photos: {
        "custom-surf":
          "Two surfers walking across the wet sand with their boards under their arms, a hazy headland behind them and another surfer at the water's edge.",
        foundation:
          "A group of surfers sitting on their boards in the water at sunset, the sky streaked pink and orange above them.",
      },
    },
    people: {
      title: "Real people. Clear answers.",
      guests: "From our guests",
      guestsNote:
        "Quoted word for word from the platforms they were left on. Every score links to its source.",
      reviewsSr: "reviews (opens in a new tab)",
      outOf: (scale: string, count: number) =>
        `out of ${scale} · ${count} reviews`,
      track: {
        region: "Guest reviews",
        previous: "Previous review",
        next: "Next review",
        from: "on",
        newTab: "(opens in a new tab)",
      },
      questions: "Questions",
      questionsNote: "The ones that usually arrive by email before a booking.",
    },
    final: {
      label: "08 · The Atlantic is calling",
      title: "Come find your flow",
      lead: "Choose your stay, explore surf, or add activities to a booking you already have.",
      ask: "Anything else? Just ask.",
      askNote:
        "Questions about your room, surf lessons or transfers: send us a message on WhatsApp or drop us an email.",
      newTab: "(opens in a new tab)",
    },
  },
  fr: {
    paths: ["Séjourner", "Surfer", "Déjà réservé"],
    place: {
      band: "Le lieu d'abord.",
      title: "Le lieu. Les gens. L'océan.",
      lead: "Découvre Imsouane à travers son littoral, son village et celles et ceux qui y vivent.",
      link: "Découvrir le lieu",
      alt: "La pointe d'Imsouane depuis le chemin de la falaise, le village et la digue du port de l'autre côté d'une eau grise.",
      waveAlt:
        "Un surfeur sur la longue droite d'Imsouane au crépuscule, un autre assis sur sa planche qui attend, l'eau plate et argentée au premier plan.",
      peopleAlt:
        "Une douzaine d'invités réunis et souriants devant la porte de la maison le soir, entre deux planches peintes, dont l'une porte l'inscription Imsouane Surf House.",
      oceanAlt:
        "Un surfeur avance dans l'eau peu profonde entre des rochers sombres, son longboard sous le bras, la houle déferlant en lignes blanches dans la baie.",
      words: ["Le lieu.", "Les gens.", "L'océan."],
    },
    surf: {
      band: "Une conversation avec l'océan.",
      bandParts: ["Une ", "conversation", " avec l'océan."],
      lead: "L'hébergement et la demi-pension à la House. Les activités Academy sont facultatives et facturées séparément.",
      photos: {
        "custom-surf":
          "Deux surfeurs traversent le sable mouillé, planche sous le bras, un promontoire dans la brume derrière eux et un autre surfeur au bord de l'eau.",
        foundation:
          "Un groupe de surfeurs assis sur leur planche dans l'eau au coucher du soleil, le ciel strié de rose et d'orange au-dessus d'eux.",
      },
    },
    people: {
      title: "Des personnes. Des réponses claires.",
      guests: "Ce que disent nos voyageurs",
      guestsNote:
        "Cités mot pour mot, dans la langue où ils ont été écrits, depuis les plateformes où ils ont été laissés. Chaque note renvoie à sa source.",
      reviewsSr: "avis (s'ouvre dans un nouvel onglet)",
      outOf: (scale: string, count: number) => `sur ${scale} · ${count} avis`,
      track: {
        region: "Avis de voyageurs",
        previous: "Avis précédent",
        next: "Avis suivant",
        from: "sur",
        newTab: "(s'ouvre dans un nouvel onglet)",
      },
      questions: "Questions",
      questionsNote:
        "Celles qui arrivent souvent par e-mail avant une réservation.",
    },
    final: {
      label: "08 · L'Atlantique t'appelle",
      title: "Viens trouver ton rythme",
      lead: "Choisis ton séjour, explore le surf ou ajoute des activités à une réservation existante.",
      ask: "Une question ? Demande-nous.",
      askNote:
        "Ta chambre, les cours de surf, les transferts : envoie-nous un message sur WhatsApp ou un e-mail.",
      newTab: "(s'ouvre dans un nouvel onglet)",
    },
  },
} as const;

/** The 7:5 grid every chapter body uses from 900px. */
const SEVEN_FIVE =
  "grid gap-10 min-[900px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] min-[900px]:gap-16";

/** The three paths every visitor is offered, in the hero and at the close. */
const PATH_HREFS = ["/original-stay", "/custom-surf", "/upgrade"] as const;

type ChapterProps = { locale: Locale };

function PathButtons({
  locale,
  className,
  onDark = false,
}: {
  locale: Locale;
  className?: string;
  onDark?: boolean;
}) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {PATH_HREFS.map((href, index) => (
        <Link
          key={href}
          href={localizeHref(href, locale)}
          className={cn(
            buttonVariants({
              variant: onDark
                ? index === 0
                  ? "sand"
                  : "shellOutline"
                : index === 0
                  ? "clay"
                  : "outline",
            }),
            "h-12 min-w-[7.5rem] px-6 text-xs",
            !onDark &&
              index > 0 &&
              "border-house-ink rounded-xl font-semibold tracking-[0.14em] uppercase",
          )}
        >
          {COPY[locale].paths[index]}
        </Link>
      ))}
    </div>
  );
}

/* 02 ------------------------------------------------------------------ */

/** "The Place." → ["The ", "Place."]; "L'océan." → ["L'", "océan."]. */
function splitAccent(text: string): [string, string] {
  const match = /^(.*[ '’])(\S+)$/.exec(text);
  return match ? [match[1]!, match[2]!] : ["", text];
}

export function PlaceChapter({ locale }: ChapterProps) {
  const t = COPY[locale].place;
  const windows = [
    { src: "/assets/auction_2.jpg", alt: t.alt, word: t.words[0] },
    { src: "/assets/the_people.jpg", alt: t.peopleAlt, word: t.words[1] },
    { src: "/assets/the_ocean.JPG", alt: t.oceanAlt, word: t.words[2] },
  ];
  const [bandLead, bandAccent] = splitAccent(t.band);

  return (
    <section id="imsouane" className="page-section">
      {/* Imsouane as a run of windows, after surfmaroc.com's spot pages:
          each a full screen, cut onto a photograph pinned to the viewport,
          so the pictures hold still while the windows' edges slide past
          them (place-window in globals.css). The copy sits on the foot of
          each window, on the page column, the way it sits on the hero: the first carries
          the section's heading, the next three spell out its title, one
          word to a window, the last word in the hero's terracotta. */}
      <div>
        <div className="place-window flex items-end">
          <div aria-hidden className="place-window-media">
            <Image
              src="/assets/imsouane_hero.jpg"
              alt=""
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div aria-hidden className="place-scrim absolute inset-0" />
          <div className="place-copy relative text-house-shell">
            <h2 className="font-display max-w-[13ch] text-[clamp(2.75rem,6vw,5.5rem)] leading-[1.02] tracking-[-0.03em] text-balance">
              {bandLead}
              <span className="text-house-terracotta-light">{bandAccent}</span>
            </h2>
            <p className="mt-5 max-w-[34rem] text-lg leading-relaxed text-pretty">
              {t.lead}
            </p>
            <Link
              href={localizeHref("/imsouane", locale)}
              className={cn(
                buttonVariants({ variant: "shellOutline" }),
                "mt-7 h-14 gap-3 rounded-full border bg-house-deep/30 py-1.5 pr-6 pl-1.5 text-sm tracking-normal normal-case",
              )}
            >
              <span className="pill-disc bg-house-shell/20">
                <MapPin aria-hidden className="size-5" />
              </span>
              {t.link}
            </Link>
            <span className="sr-only">{t.waveAlt}</span>
          </div>
        </div>

        {windows.map((w) => {
          const [lead, accent] = splitAccent(w.word);
          return (
            <div key={w.src} className="place-window flex items-end">
              <div className="place-window-media">
                <Image
                  src={w.src}
                  alt={w.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
              <div aria-hidden className="place-scrim absolute inset-0" />
              <p className="place-copy font-display relative text-[clamp(3rem,9vw,7.5rem)] leading-none tracking-[-0.03em] text-house-shell">
                {lead}
                <span className="text-house-terracotta-light">{accent}</span>
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

/* 03 ------------------------------------------------------------------ */

/**
 * The packages' photographs on the home page (each package page keeps its
 * own), where to hold each frame in the arch, and what each shows.
 */
const PHOTOS = {
  "custom-surf": { src: "/assets/imsouane_2.jpg", position: "30% 50%" },
  foundation: { src: "/assets/imsouan_1.jpg", position: "60% 50%" },
  "classic-longboard": { src: "/assets/surf_2.jpg", position: "50% 50%" },
} as const;

const LONGBOARD_ALT = {
  en: "A surfer carrying a white single-fin longboard across wet sand lit gold by the low sun.",
  fr: "Un surfeur porte un longboard blanc à simple dérive sur le sable mouillé, doré par le soleil bas.",
} as const satisfies Record<Locale, string>;

export function SurfChapter({ locale }: ChapterProps) {
  const t = COPY[locale].surf;
  const [before, word, after] = t.bandParts;
  // Two lines: "A conversation" / "with the ocean.", the second set word by
  // word on terracotta, so each word is its own block.
  const firstLine = `${before}${word}`.trim();
  const secondLine = after.trim().split(" ");
  const custom = packageBySlug("custom-surf", locale);

  // Custom Surf, which is sold, from the package data and leading with its
  // price; then the two programmes. Every row's button opens the package's
  // own page; the programmes add a question to the team beside it.
  const items: PackageItem[] = [
    {
      slug: custom.slug,
      name: custom.name,
      subtitle: custom.subtitle,
      summary: custom.summary,
      meta: custom.rates
        ? `${PACKAGE_UI[locale].from} ${euros(custom.rates.from, locale)} · ${perLabel(custom, locale)}`
        : "",
      facts: [...CUSTOM_SURF_FACTS[locale]],
      href: custom.href,
      cta: custom.cta,
      src: PHOTOS["custom-surf"].src,
      position: PHOTOS["custom-surf"].position,
      alt: t.photos["custom-surf"],
    },
    ...HOME_PROGRAMMES[locale].map((programme) => ({
      slug: programme.slug,
      name: programme.name,
      subtitle: programme.subtitle,
      summary: programme.summary,
      meta: programme.facts[0].label,
      facts: [...programme.facts],
      note: programme.note,
      href: localizeHref(programme.page, locale),
      cta: programme.explore,
      ask: {
        href: `${WHATSAPP_HREF}?text=${encodeURIComponent(programme.message)}`,
        label: programme.cta,
        newTab: locale === "fr" ? "(s'ouvre dans un nouvel onglet)" : "(opens in a new tab)",
      },
      src: PHOTOS[programme.slug].src,
      position: PHOTOS[programme.slug].position,
      alt:
        programme.slug === "foundation"
          ? t.photos.foundation
          : LONGBOARD_ALT[locale],
    })),
  ];
  return (
    <section id="surf" className="page-section">
      {/* After the reference's spa section: the open package's photograph
          in a framed arch on the left, held while the right column scrolls;
          the heading, the lead and the way in on the right, then the
          packages as an accordion (PackagesList). */}
      <PackagesList
        items={items}
        intro={
          <>
            <h2 className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.92] tracking-[-0.035em]">
              <span className="block">{firstLine}</span>
              <span className="mt-[0.08em] flex flex-wrap gap-[0.12em]">
                {secondLine.map((w) => (
                  <span
                    key={w}
                    className="rounded-[0.12em] bg-house-terracotta-light px-[0.08em] pb-[0.06em]"
                  >
                    {w}
                  </span>
                ))}
              </span>
            </h2>
            <p className="mt-7 max-w-[32rem] text-lg leading-relaxed text-pretty text-house-muted lg:text-xl">
              {t.lead}
            </p>
            <BookButton className="mt-8 h-14 gap-3 rounded-full py-1.5 pr-6 pl-1.5 text-sm tracking-normal normal-case">
              <span className="pill-disc">
                <ArrowRight aria-hidden className="size-5" />
              </span>
              {custom.bookLabel}
            </BookButton>
          </>
        }
      />
    </section>
  );
}

/* 07 ------------------------------------------------------------------ */

export function PeopleChapter({ locale }: ChapterProps) {
  const t = COPY[locale].people;
  const reviews = [...REVIEWS_ROW_ONE, ...REVIEWS_ROW_TWO];
  const [titleLead, titleAccent] = t.title.split(/(?<=\.) /) as [
    string,
    string,
  ];

  return (
    <section id="people" className="page-section">
      {/* The guests, then the plain answers. The title in two lines with
          its second half in terracotta; the platforms' own scores in one
          ink pill opposite, each linked to its source; then one quote at a
          time, set large (ReviewStage). The questions follow on the page's
          usual grid. */}
      <div className="page-wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-8">
          <h2 className="font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-[-0.035em]">
            <span className="block">{titleLead}</span>
            <span className="block text-house-terracotta">{titleAccent}</span>
          </h2>
          <ul className="grid w-full grid-cols-3 rounded-[1.75rem] bg-house-ink text-house-shell sm:flex sm:w-auto sm:rounded-full">
            {PLATFORMS.map((platform) => (
              <li
                key={platform.name}
                className="border-house-shell/15 not-last:border-r"
              >
                <a
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex min-h-11 flex-col gap-2 rounded-full px-4 py-4 sm:flex-row sm:items-center sm:gap-3 sm:px-6"
                >
                  <span className="font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-none tracking-[-0.03em]">
                    {platform.score.split(" ")[0]}
                  </span>
                  <span className="text-sm leading-tight">
                    <span className="flex items-center gap-1 font-semibold group-hover:underline">
                      {platform.name}
                      <ArrowUpRight aria-hidden className="size-3.5" />
                    </span>
                    <span className="block text-house-shell/75 tabular-nums">
                      {t.outOf(
                        platform.score.split(" / ")[1] ?? "",
                        platform.count,
                      )}
                    </span>
                  </span>
                  <span className="sr-only"> {t.reviewsSr}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 grid gap-6 min-[900px]:mt-20 min-[900px]:grid-cols-[minmax(0,3fr)_minmax(0,9fr)] min-[900px]:gap-16">
          <p className="max-w-[24ch] text-base leading-relaxed text-pretty text-house-muted">
            {t.guestsNote}
          </p>
          <ReviewStage reviews={reviews} labels={t.track} />
        </div>
      </div>

      <div className="page-wrap mt-20 grid gap-6 min-[900px]:mt-28 min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] min-[900px]:gap-16">
        <div>
          <h3 className="font-display text-2xl">{t.questions}</h3>
          <p className="text-house-muted mt-3 max-w-[30ch] text-base leading-relaxed text-pretty">
            {t.questionsNote}
          </p>
        </div>

        <div className="border-house-ink border-t">
          {FAQ[locale].map((item) => (
            <details
              key={item.question}
              className="details-reveal group border-house-ink/20 border-b"
            >
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-medium [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  aria-hidden
                  className="size-5 shrink-0 transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <p className="text-house-muted max-w-[62ch] pb-6 text-base leading-relaxed text-pretty">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* 08 ------------------------------------------------------------------ */

export function FinalChapter({ locale }: ChapterProps) {
  const t = COPY[locale].final;

  return (
    <section
      id="final"
      className="bg-house-ink text-house-shell py-20 min-[900px]:py-28"
    >
      <div className={cn("page-wrap min-[900px]:items-end", SEVEN_FIVE)}>
        <div>
          <p className="text-house-shell/75 text-sm font-semibold tracking-[0.16em] tabular-nums">
            {t.label}
          </p>
          <h2 className="font-display mt-5 text-[clamp(2.75rem,7vw,6rem)] leading-[0.98] tracking-[-0.025em] text-balance">
            {t.title}
          </h2>
          <p className="text-house-shell/80 mt-6 max-w-[36ch] text-lg leading-relaxed text-pretty">
            {t.lead}
          </p>
          <PathButtons locale={locale} onDark className="mt-10" />
        </div>

        <div
          id="contact"
          className="border-house-shell/30 border-t pt-8 min-[900px]:border-t-0 min-[900px]:border-l min-[900px]:pt-0 min-[900px]:pl-10"
        >
          <p className="font-display text-2xl">{t.ask}</p>
          <p className="text-house-shell/75 mt-2 text-base leading-relaxed text-pretty">
            {t.askNote}
          </p>
          <ul className="mt-5 flex flex-col">
            {contactChannels(locale).map(
              ({ icon: Icon, prefix, label, href, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="text-house-shell inline-flex min-h-11 items-center gap-3 text-base underline-offset-4 hover:underline"
                  >
                    <Icon aria-hidden className="size-4 shrink-0" />
                    <span className="sr-only">{prefix}: </span>
                    {label}
                    {external && <span className="sr-only"> {t.newTab}</span>}
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
