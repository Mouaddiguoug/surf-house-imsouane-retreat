import {
  Footprints,
  LifeBuoy,
  MessageCircle,
  PersonStanding,
  Waves,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

import { WHATSAPP_HREF } from "@/components/shared/contact-channels";
import { buttonVariants } from "@/components/ui/button";
import { HOME_PROGRAMMES } from "@/features/home/data/home-packages";
import {
  ArchChapter,
  EveningBand,
  HeroSheet,
  MottoBand,
  PILL,
  PackageClose,
  PackageIncluded,
  PackagePageHero,
  sentences,
  splitLast,
} from "@/features/packages/components/package-chapters";
import { WeekRail } from "@/features/packages/components/week-rail";
import { packageBySlug } from "@/features/packages/data/packages";
import { localizeHref, type Locale } from "@/lib/i18n/locale";
import { cn } from "@/lib/utils/cn";

/**
 * Every word on the page, in both languages, from the house's own copy
 * for The Foundation. The two versions are not translations of each other
 * line for line — the French was written separately — so each keeps its own
 * phrasing rather than being forced into the other's shape.
 */
const COPY = {
  en: {
    lede: "Ever caught a wave and wondered why that one worked when the others didn't? The Foundation is seven nights of structured surf coaching, personalised attention, yoga and surfskate, with the warmth and everyday life of the house around you.",
    groups: {
      eyebrow: "Coaching · Two groups",
      title: "Your level. Your group. Your progress.",
      body: [
        "We all learn differently, and someone catching their first wave doesn't need the same guidance as a surfer who's already comfortable in the water. So The Foundation runs two separate learning groups, each with its own objectives and personalised coaching feedback.",
      ],
      alt: "A surfer standing up on a small, wind-textured wave at Imsouane while two others paddle back out behind.",
    },
    method: {
      eyebrow: "Coaching · The method",
      title: "Every session has a purpose",
      body: [
        "A good surf instructor doesn't simply show you what to do. They help you understand why. Imsouane Surf Academy teaches to a structured approach: clear objectives, practical experience, observation and personalised feedback.",
        "We don't measure a successful week by counting the waves you caught. What matters is what you understood along the way. Less guessing. More understanding. Stronger foundations.",
        "Understanding the ocean also means learning to respect it. Reading conditions, spotting hazards, respecting other surfers and knowing your limits are taught alongside technique. Surfing carries risks no lesson can remove, and knowing when not to paddle out matters as much as knowing how.",
      ],
      alt: "A surfer riding a peeling right at dusk while another sits out on the shoulder, watching.",
    },
    reset: {
      eyebrow: "Included · Surf, yoga, surfskate",
      title: "Surf. Move. Reset.",
      body: [
        "Learning doesn't stop when you leave the water. Five guided surf sessions give you ten hours of coaching across the week: time to practise, ask questions, get feedback and connect what you learned in one session to the next.",
        "Four yoga sessions work on mobility, breathing, body awareness and recovery. One surfskate session takes balance, coordination and surfing movements onto dry land.",
        "And between all of it? Rest. Take a walk. Read a book. Watch the waves, or simply do nothing for a while. After all, you're on holiday too.",
      ],
      alt: "A yoga class on the rooftop: five people seated on mats facing the sea, the sun low over the bay behind them.",
    },
    tea: {
      eyebrow: "Every day · Sunset Tea",
      title: "Sunset Tea, our little daily ritual",
      body: [
        "As the sun starts to go down and everyone returns from their day, we gather for tea. Every day, we invite you to our complimentary Sunset Tea, served with a little homemade cake.",
        "Some share stories from their surf session. Others listen, chat or simply enjoy the last light of the day. No ceremony, no complicated schedule: just tea, something sweet and a little time together. It's often in these simple moments that new friendships begin.",
      ],
      alt: "The rooftop terrace at dusk: low seating and rugs around a table, the village rooftops and the bay stretching out beyond.",
    },
    rhythm: {
      heading: "Every day has its own story",
      intro:
        "No two days at the house feel exactly the same. There are moments to learn, focus, cook, laugh, share, and simply enjoy being together.",
      entries: [
        {
          time: "Mon–Tue",
          title: "Good habits, good energy",
          body: "Movement, focus and balanced meals: building your foundations without rushing.",
          src: "/assets/evening_theory.jpg",
          alt: "A small group in wetsuits standing with their boards on the sand at Imsouane, the hills across the bay behind them.",
        },
        {
          time: "Wed",
          title: "Let's get cooking",
          body: "The kitchen becomes the meeting place, with recipes to discover and cook together.",
          src: "/assets/book-a-stay/6.jpg",
          alt: "The house's common room: long dining tables by the windows, and shelves of jars and plants at the kitchen end.",
        },
        {
          time: "Thu",
          title: "Let the good energy flow",
          body: "More confidence, more shared stories, and time to enjoy the house.",
          src: "/assets/skateboard.JPG",
          alt: "A girl in a pink skirt riding a skateboard down a concrete ramp in the village while friends and neighbours stand and watch.",
        },
        {
          time: "Fri",
          title: "Couscous Friday",
          body: "A shared meal, with the week's waves and small wins retold around the table.",
          src: "/assets/surf_fuel.jpg",
          alt: "Guests at the long table inside the house, mid-meal, a surfboard leaning in the foreground and the house dog underfoot.",
        },
        {
          time: "Sat",
          title: "Movie night or live music",
          body: "A screening or live music, depending on the house program.",
          src: "/assets/book-a-stay/5.jpg",
          alt: "A corner of the lounge: low cushioned seating, a guitar against the wall and a carved surfboard beside the window.",
        },
        {
          time: "Sun",
          title: "A taste of local cuisine",
          body: "A shared meal inspired by the cooking of our region.",
          src: "/assets/book-a-stay/3.jpg",
          alt: "The common room in daylight: red rugs and cushions, a carved surfboard, and tables set by the bright windows.",
        },
      ],
      note: "Sunset Tea is complimentary every day. House gatherings, themed meals and evening activities follow the weekly program and may vary from one stay to another.",
    },
    roots: {
      eyebrow: "Roots · The village",
      title: "Imsouane, beyond the waves",
      body: [
        "Imsouane is more than a surf spot. It's a coastal village with its own rhythm, people, food and everyday relationship with the ocean.",
        "Walk through the village, discover the harbour, enjoy local flavours, or find a place to sit and watch life unfold. There's no need to turn every moment into an organised activity. Sometimes the best memories happen naturally.",
      ],
      alts: [
        "The stone steps down the cliff to the beach at Imsouane, the bay curving away below and the village on the headland beyond.",
        "The point at Imsouane from the cliff path, the village and the harbour wall on the far headland across grey water.",
      ],
    },
    home: {
      eyebrow: "The house · Since 2012",
      title: "Your home by the ocean",
      body: [
        "We've been welcoming surfers and travellers since 2012, and the things we love most are still simple. Breakfast before heading out. Stories after a session. Tea at sunset. Dinner around the table.",
        "Some guests arrive alone, others with friends. Some love long conversations; others prefer watching the ocean in silence. There's room for different personalities and different rhythms. Come as a guest. Feel at home.",
      ],
      alt: "Guests at the long table inside the house, mid-meal, a surfboard leaning in the foreground and the house dog underfoot.",
    },
    included: {
      heading: "What the seven nights are planned to include",
      intro: [
        "Arrive on Saturday and leave the following Saturday, or arrive on Sunday and leave the following Sunday. Seven nights either way.",
        "The programme's dates, prices and opening are subject to confirmation, and it is not open for booking yet.",
      ],
      groups: [
        {
          title: "Accommodation & meals",
          items: [
            "7 nights in your selected accommodation",
            "7 breakfasts",
            "7 dinners",
            "Complimentary daily Sunset Tea with a little cake",
          ],
        },
        {
          title: "Imsouane Surf Academy",
          items: [
            "5 guided surf sessions of 2 hours each — 10 hours planned",
            "Separate beginner and intermediate groups",
            "Learning objectives adapted to your level",
            "Personalised instructor feedback",
            "Ocean awareness and responsible surfing",
            "Program surfboards on scheduled activity days",
          ],
        },
        {
          title: "Movement & recovery",
          items: ["4 yoga sessions", "1 surfskate session"],
        },
        {
          title: "Life at the house",
          items: [
            "Shared meals and a welcoming community",
            "Weekly house gatherings, following the program during your stay",
            "Free time to discover Imsouane at your own pace",
          ],
        },
      ],
      notes: [
        {
          title: "Make it your own",
          body: "Private surf coaching, extra yoga, extra surfskate sessions and airport transfers can be arranged at an additional cost, subject to availability. Lunches are not included in the half-board package.",
        },
        {
          title: "Travelling with someone who doesn't surf?",
          body: "They're welcome too, in one of our eligible private rooms. Companion stays are arranged personally rather than through online booking, so message us on WhatsApp or by email and we'll find the right arrangement together.",
        },
        {
          title: "Good to know",
          body: "Up to 16 guests in total, surfers and companions included. Coaching is delivered by Imsouane Surf Academy.",
        },
      ],
    },
  },
  fr: {
    lede: "T'est-il déjà arrivé de prendre une vague sans vraiment comprendre pourquoi celle-ci a fonctionné et pas les autres ? The Foundation est un programme de sept nuits qui associe un apprentissage structuré du surf, un accompagnement personnalisé, du yoga et du surfskate à la vie chaleureuse de la maison.",
    groups: {
      eyebrow: "Coaching · Deux groupes",
      title: "Ton niveau. Ton groupe. Ta progression.",
      body: [
        "Nous n'apprenons pas tous de la même manière. Un débutant n'a pas les mêmes besoins qu'un surfeur qui prend déjà des vagues. C'est pourquoi The Foundation propose deux groupes distincts, chacun avec ses objectifs pédagogiques et son suivi personnalisé.",
      ],
      alt: "Un surfeur debout sur une petite vague ridée par le vent à Imsouane, deux autres repartant à la rame derrière lui.",
    },
    method: {
      eyebrow: "Coaching · La méthode",
      title: "Chaque séance a un objectif",
      body: [
        "Un bon moniteur ne se contente pas de te montrer quoi faire. Il t'aide à comprendre pourquoi. L'enseignement d'Imsouane Surf Academy repose sur une progression structurée, associant objectifs pédagogiques, pratique, observation et retours personnalisés.",
        "Nous ne mesurons pas la réussite d'une semaine au nombre de vagues prises. Ce qui nous intéresse, c'est ce que tu as compris en chemin. Moins de hasard. Plus de compréhension. Des bases plus solides.",
        "Apprendre à connaître l'océan, c'est aussi apprendre à le respecter : comprendre les conditions, identifier les dangers, respecter les autres surfeurs et reconnaître ses limites. Le surf comporte des risques qu'aucun cours ne peut faire disparaître, et savoir quand ne pas entrer à l'eau est aussi important que savoir surfer.",
      ],
      alt: "Un surfeur sur une droite qui déroule au crépuscule, pendant qu'un autre attend sur l'épaule.",
    },
    reset: {
      eyebrow: "Inclus · Surf, yoga, surfskate",
      title: "Surfer. Bouger. Se ressourcer.",
      body: [
        "L'apprentissage ne s'arrête pas lorsqu'on sort de l'eau. Cinq séances accompagnées par nos moniteurs, soit dix heures de coaching prévues : le temps de pratiquer, de poser des questions, de recevoir des conseils et de faire le lien d'une séance à l'autre.",
        "Quatre séances de yoga pour la mobilité, la respiration, la conscience du corps et la récupération. Une séance de surfskate pour explorer l'équilibre, la coordination et les mouvements du surf sur la terre ferme.",
        "Et entre toutes ces activités ? Se reposer. Se promener. Lire un livre. Regarder les vagues, ou tout simplement ne rien faire. Après tout, tu es aussi en vacances.",
      ],
      alt: "Un cours de yoga sur le toit-terrasse : cinq personnes assises sur leurs tapis face à la mer, le soleil bas sur la baie.",
    },
    tea: {
      eyebrow: "Chaque jour · Sunset Tea",
      title: "Le Sunset Tea, notre petit rendez-vous quotidien",
      body: [
        "Lorsque le soleil commence à descendre et que chacun revient de sa journée, on se retrouve autour d'un thé. Chaque jour, on t'offre le Sunset Tea, accompagné d'un petit gâteau.",
        "Certains racontent leur session de surf. D'autres écoutent, discutent ou profitent tranquillement de la fin de journée. Pas de cérémonie ni de programme compliqué : juste un thé, quelque chose de bon à partager et un peu de temps ensemble. C'est souvent là que les rencontres commencent.",
      ],
      alt: "Le toit-terrasse au crépuscule : banquettes basses et tapis autour d'une table, les toits du village et la baie au-delà.",
    },
    rhythm: {
      heading: "Chaque jour a son histoire",
      intro:
        "À la maison, les journées ne se ressemblent pas toutes. Il y a des moments pour apprendre, se concentrer, cuisiner, rire ou simplement profiter d'être ensemble.",
      entries: [
        {
          time: "Lun–Mar",
          title: "Prendre de bonnes habitudes",
          body: "Du mouvement, de la concentration et des repas équilibrés : on construit ses bases sans se précipiter.",
          src: "/assets/evening_theory.jpg",
          alt: "Un petit groupe en combinaison debout avec ses planches sur le sable d'Imsouane, les collines de l'autre côté de la baie.",
        },
        {
          time: "Mer",
          title: "Autour de la cuisine",
          body: "La cuisine devient un lieu de rencontre, avec des recettes à découvrir et à préparer ensemble.",
          src: "/assets/book-a-stay/6.jpg",
          alt: "La salle commune de la maison : de grandes tables près des fenêtres, et des étagères de bocaux et de plantes côté cuisine.",
        },
        {
          time: "Jeu",
          title: "Laisser place à l'énergie",
          body: "Plus de confiance, plus de partage, et le temps de profiter de la maison.",
          src: "/assets/skateboard.JPG",
          alt: "Une fille en jupe rose descend une rampe en béton en skateboard dans le village, sous le regard d'amis et de voisins.",
        },
        {
          time: "Ven",
          title: "Le couscous du vendredi",
          body: "Un repas à partager, et les vagues et petites réussites de la semaine racontées à table.",
          src: "/assets/surf_fuel.jpg",
          alt: "Des invités à la grande table de la maison, en plein repas, une planche de surf au premier plan et le chien de la maison sous la table.",
        },
        {
          time: "Sam",
          title: "Cinéma ou musique",
          body: "Projection ou musique live, selon la programmation de la maison.",
          src: "/assets/book-a-stay/5.jpg",
          alt: "Un coin du salon : banquettes basses et coussins, une guitare contre le mur et une planche sculptée près de la fenêtre.",
        },
        {
          time: "Dim",
          title: "Les saveurs d'ici",
          body: "Un repas qui met à l'honneur la cuisine de notre région.",
          src: "/assets/book-a-stay/3.jpg",
          alt: "La salle commune en plein jour : tapis rouges et coussins, une planche sculptée et des tables près des fenêtres lumineuses.",
        },
      ],
      note: "Le Sunset Tea est offert chaque jour. Les rencontres, les repas et les animations suivent le rythme de la maison ; leur déroulement peut varier selon la semaine.",
    },
    roots: {
      eyebrow: "Roots · Le village",
      title: "Imsouane, au-delà des vagues",
      body: [
        "Imsouane, ce n'est pas seulement son spot de surf. C'est un village côtier, avec son rythme, ses habitants, sa cuisine et sa relation quotidienne avec l'océan.",
        "Promène-toi dans le village, découvre le port, goûte aux saveurs locales ou installe-toi pour regarder la vie passer. Pas besoin de transformer chaque instant en activité organisée. Parfois, les meilleurs souvenirs arrivent naturellement.",
      ],
      alts: [
        "Les marches de pierre qui descendent la falaise vers la plage d'Imsouane, la baie en contrebas et le village sur le promontoire.",
        "La pointe d'Imsouane depuis le chemin de la falaise, le village et la digue du port de l'autre côté d'une eau grise.",
      ],
    },
    home: {
      eyebrow: "La maison · Depuis 2012",
      title: "Ta maison au bord de l'océan",
      body: [
        "Nous accueillons des voyageurs et des surfeurs depuis 2012, et ce que nous aimons le plus reste simple. Le petit-déjeuner avant le surf. Les histoires au retour de l'eau. Le thé au coucher du soleil. Les dîners autour de la table.",
        "Certains arrivent seuls, d'autres entre amis. Certains aiment les grandes discussions, d'autres préfèrent regarder l'océan en silence. Il y a de la place pour toutes les personnalités et tous les rythmes. Tu arrives comme un invité. Tu te sens comme chez toi.",
      ],
      alt: "Des invités à la grande table de la maison, en plein repas, une planche de surf au premier plan et le chien de la maison sous la table.",
    },
    included: {
      heading: "Ce que les 7 nuits doivent comprendre",
      intro: [
        "Arrivée le samedi, départ le samedi suivant. Ou arrivée le dimanche, départ le dimanche suivant. Sept nuits dans les deux cas.",
        "Les dates, les prix et l'ouverture du programme restent à confirmer ; il n'est pas encore ouvert à la réservation.",
      ],
      groups: [
        {
          title: "Hébergement et repas",
          items: [
            "7 nuits dans l'hébergement choisi",
            "7 petits-déjeuners",
            "7 dîners en demi-pension",
            "Sunset Tea quotidien avec un petit gâteau, offert",
          ],
        },
        {
          title: "Imsouane Surf Academy",
          items: [
            "5 séances de surf encadrées de 2 heures — 10 heures prévues",
            "Deux groupes distincts : débutants et intermédiaires",
            "Objectifs pédagogiques adaptés au niveau",
            "Suivi et retours personnalisés",
            "Sécurité et connaissance de l'océan",
            "Planches du programme les jours d'activité prévus",
          ],
        },
        {
          title: "Mouvement et récupération",
          items: ["4 séances de yoga", "1 séance de surfskate"],
        },
        {
          title: "Vie à la maison",
          items: [
            "Repas partagés et rendez-vous conviviaux",
            "Programme hebdomadaire de la maison pendant ton séjour",
            "Temps libre pour profiter d'Imsouane à ton rythme",
          ],
        },
      ],
      notes: [
        {
          title: "Personnalise ton séjour",
          body: "Cours particuliers de surf, yoga ou surfskate supplémentaires et transferts aéroport peuvent être organisés en supplément, selon les disponibilités. Les déjeuners ne sont pas compris dans la demi-pension.",
        },
        {
          title: "Tu viens avec quelqu'un qui ne surfe pas ?",
          body: "Il est le bienvenu, dans l'une de nos catégories d'hébergement privé éligibles. Ces séjours s'organisent personnellement et ne sont pas réservables en ligne : écris-nous par WhatsApp ou par e-mail et on trouvera ensemble la formule adaptée.",
        },
        {
          title: "Informations pratiques",
          body: "16 personnes au maximum, surfeurs et accompagnants compris. Enseignement assuré par Imsouane Surf Academy.",
        },
      ],
    },
  },
} as const satisfies Record<Locale, unknown>;

/** The close of the page, on ink. */
const CLOSING = {
  en: {
    heading: "Come for the waves. Take something more home.",
    body: [
      "Maybe it's a wave you finally understand, a movement that suddenly makes sense, or a conversation over Sunset Tea.",
      "We won't promise to turn you into an expert in seven nights. What we offer is a thoughtful approach to learning, personal attention and a welcoming place to call home.",
    ],
    whatsapp: "Questions? WhatsApp us",
  },
  fr: {
    heading: "Viens pour les vagues. Repars avec bien plus.",
    body: [
      "Peut-être une vague que tu auras enfin comprise, un mouvement qui devient évident, ou une conversation autour d'un thé au coucher du soleil.",
      "On ne te promet pas de devenir expert en sept nuits. Ce qu'on te propose, c'est une manière réfléchie d'apprendre, une attention personnelle et une maison où tu te sentiras bien.",
    ],
    whatsapp: "Une question ? WhatsApp",
  },
} as const satisfies Record<Locale, unknown>;

/**
 * The few words the page says itself, around the house's copy: the
 * captions, the three things the week holds, and the screen-reader notes.
 */
const UI = {
  en: {
    facts: "The week at a glance",
    week: ["5 surf sessions · 10 h", "4 yoga sessions", "1 surfskate session"],
    weekLabel: "What the week holds",
    academy: "Imsouane Surf Academy",
    whatsapp: " (WhatsApp, opens in a new tab)",
  },
  fr: {
    facts: "La semaine en bref",
    week: [
      "5 séances de surf · 10 h",
      "4 séances de yoga",
      "1 séance de surfskate",
    ],
    weekLabel: "Ce que contient la semaine",
    academy: "Imsouane Surf Academy",
    whatsapp: " (WhatsApp, s'ouvre dans un nouvel onglet)",
  },
} as const satisfies Record<Locale, unknown>;

const WEEK_ICONS = [Waves, PersonStanding, Footprints] as const;

/** A WhatsApp chat with the house, the question already written. */
function askHref(locale: Locale) {
  const message = HOME_PROGRAMMES[locale].find(
    (programme) => programme.slug === "foundation",
  )!.message;
  return `${WHATSAPP_HREF}?text=${encodeURIComponent(message)}`;
}

type Props = { locale: Locale };

/** The way in, hero and close alike: a question on WhatsApp, as a pill. */
function AskPill({ locale, onInk = false }: Props & { onInk?: boolean }) {
  const pkg = packageBySlug("foundation", locale);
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

function FoundationHero({ locale }: Props) {
  const pkg = packageBySlug("foundation", locale);
  const [name, line] = pkg.title.split(" — ") as [string, string];

  return (
    <PackagePageHero
      id="the-foundation"
      image={pkg.image}
      imagePosition={pkg.imagePosition}
      lines={[name, line]}
      lede={COPY[locale].lede}
      action={<AskPill locale={locale} />}
      secondary={{
        href: localizeHref(pkg.secondary.href, locale),
        label: pkg.secondary.label,
      }}
      facts={pkg.facts}
      factsLabel={UI[locale].facts}
    />
  );
}

/** The two groups, in the arch: three short sentences, the last in terracotta. */
function LevelChapter({ locale }: Props) {
  const t = COPY[locale].groups;
  return (
    <ArchChapter
      id="your-level"
      lines={sentences(t.title)}
      body={t.body}
      image={{
        src: "/assets/video_analysis.JPG",
        alt: t.alt,
        position: "45% 50%",
      }}
    />
  );
}

/* Motto --------------------------------------------------------------- */

/** The programme's own three lines, on the home page's deep-ocean pause. */
function FoundationMotto({ locale }: Props) {
  return (
    <MottoBand
      line={packageBySlug("foundation", locale).subtitle}
      caption={UI[locale].academy}
    />
  );
}

/* The method ---------------------------------------------------------- */

/**
 * Two beats. First the method: the session in the framed arch, held on
 * screen from lg while the column beside it scrolls, the heading with its
 * second line set word by word on terracotta, the lead, and the second
 * paragraph's closing three sentences pulled out large ("Less guessing.
 * More understanding. Stronger foundations."), the way the page sets its
 * other three-beat lines. The safety paragraph follows as its own note.
 *
 * Then Surf. Move. Reset.: the rooftop yoga across the page, and under it
 * the title's three words as three columns, each with what it holds and
 * its paragraph, so the week reads as its title says.
 */
function MethodChapter({ locale }: Props) {
  const method = COPY[locale].method;
  const reset = COPY[locale].reset;
  const ui = UI[locale];
  const words = method.title.split(" ");
  const firstLine = words.slice(0, 2).join(" ");
  const secondLine = words.slice(2);
  const [lead, measure, safety] = method.body;
  const measureSentences = sentences(measure);
  const measureIntro = measureSentences.slice(0, -3).join(" ");
  const measureBeats = measureSentences.slice(-3);
  const resetWords = sentences(reset.title);
  // What each word holds: Surf the surf sessions, Move yoga and surfskate,
  // Reset nothing scheduled at all.
  const holds = [[0], [1, 2], []] as const;

  return (
    <>
      <section id="the-method" aria-labelledby="the-method-title" className="page-section">
        <div className="packages-layout page-wrap">
          <div className="packages-frame [grid-area:frame]">
            <div className="packages-frame-panel">
              <div className="packages-frame-arch relative bg-house-sand">
                <Image
                  src="/assets/imsouane_hero.jpg"
                  alt={method.alt}
                  fill
                  sizes="(min-width: 1024px) 38vw, 90vw"
                  style={{ objectPosition: "60% 50%" }}
                  className="object-cover"
                />
              </div>
              <p
                aria-hidden
                className="mt-5 text-center text-xs font-semibold tracking-[0.24em] text-house-muted uppercase"
              >
                {ui.academy}
              </p>
            </div>
          </div>

          <div className="[grid-area:intro]">
            <h2
              id="the-method-title"
              className="font-display text-[clamp(3rem,6vw,5.5rem)] leading-[0.92] tracking-[-0.035em]"
            >
              <span className="block">{firstLine}</span>
              <span className="mt-[0.08em] flex flex-wrap gap-[0.12em]">
                {secondLine.map((word) => (
                  <span
                    key={word}
                    className="rounded-[0.12em] bg-house-terracotta-light px-[0.08em] pb-[0.06em]"
                  >
                    {word}
                  </span>
                ))}
              </span>
            </h2>
            <p className="mt-7 max-w-136 text-lg leading-relaxed text-pretty text-house-muted lg:text-xl">
              {lead}
            </p>
            <p className="mt-5 max-w-136 text-base leading-relaxed text-pretty">
              {measureIntro}
            </p>
          </div>

          <div className="[grid-area:list] lg:self-start">
            <p className="border-t border-border pt-8 font-display text-[clamp(2rem,3.4vw,3.25rem)] leading-[1.02] tracking-[-0.03em]">
              {measureBeats.map((beat, i) => (
                <span
                  key={beat}
                  className={cn(
                    "block",
                    i === measureBeats.length - 1 && "text-house-terracotta",
                  )}
                >
                  {beat}
                </span>
              ))}
            </p>

            <aside className="mt-12 flex max-w-136 gap-4 rounded-panel bg-house-sand p-6 md:p-7">
              <LifeBuoy
                aria-hidden
                className="mt-0.5 size-6 shrink-0 text-house-terracotta"
                strokeWidth={1.5}
              />
              <p className="text-base leading-relaxed text-pretty">{safety}</p>
            </aside>
          </div>
        </div>
      </section>

      <section
        id="surf-move-reset"
        aria-labelledby="surf-move-reset-title"
        className="page-section"
      >
        <div className="page-wrap">
          <h2 id="surf-move-reset-title" className="sr-only">
            {reset.title}
          </h2>
          <div className="relative aspect-[4/3] overflow-hidden rounded-panel bg-house-sand sm:aspect-[16/9] lg:aspect-[21/9]">
            <Image
              src="/assets/yoga_session.jpg"
              alt={reset.alt}
              fill
              sizes="(min-width: 1400px) 1280px, 100vw"
              style={{ objectPosition: "50% 35%" }}
              className="object-cover"
            />
          </div>

          <ol className="mt-12 grid gap-10 md:mt-14 md:grid-cols-3 md:grid-rows-[auto_auto_1fr] md:gap-x-0 md:gap-y-0">
            {resetWords.map((word, i) => (
              <li
                key={word}
                className="not-first:border-t not-first:border-border not-first:pt-10 md:row-span-3 md:grid md:grid-rows-subgrid md:px-8 md:not-first:border-t-0 md:not-first:border-l md:not-first:pt-0 md:first:pl-0 md:last:pr-0"
              >
                <p
                  aria-hidden
                  className={cn(
                    "font-display text-[clamp(2.5rem,4vw,3.75rem)] leading-[0.95] tracking-[-0.03em]",
                    i === resetWords.length - 1 && "text-house-terracotta",
                  )}
                >
                  {word}
                </p>
                {/* Reset holds nothing scheduled; its empty row keeps the
                    three paragraphs on one line from md. */}
                {holds[i].length > 0 ? (
                  <ul className="mt-6 flex flex-col gap-2.5">
                    {holds[i].map((index) => {
                      const Icon = WEEK_ICONS[index];
                      return (
                        <li
                          key={index}
                          className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase"
                        >
                          <Icon
                            aria-hidden
                            className="size-5 text-house-terracotta"
                            strokeWidth={1.5}
                          />
                          {ui.week[index]}
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div aria-hidden className="hidden md:block" />
                )}
                <p className="mt-5 text-base leading-relaxed text-pretty text-house-muted">
                  {reset.body[i]}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

/* Evenings ------------------------------------------------------------ */

/**
 * Sunset Tea over the rooftop, full screen, title and lead in two columns
 * along its foot. The week follows as its own chapter (WeekChapter).
 */
function EveningsChapter({ locale }: Props) {
  const tea = COPY[locale].tea;
  return (
    <EveningBand
      id="sunset-tea"
      src="/assets/rooftop.JPG"
      alt={tea.alt}
      title={tea.title}
      body={tea.body}
    />
  );
}

const RAIL_LABEL = {
  en: "The week, day by day",
  fr: "La semaine, jour par jour",
} as const satisfies Record<Locale, string>;

/**
 * The week as a pinned rail of days (WeekRail): the heading's last words
 * on terracotta, one arch-photo card a day carried sideways by the scroll
 * along a ticked axis.
 */
function WeekChapter({ locale }: Props) {
  const rhythm = COPY[locale].rhythm;
  const words = rhythm.heading.split(" ");
  return (
    <WeekRail
      id="the-rhythm-of-the-house"
      heading={[words.slice(0, 3).join(" "), words.slice(3)]}
      intro={rhythm.intro}
      entries={rhythm.entries}
      note={rhythm.note}
      label={RAIL_LABEL[locale]}
    />
  );
}

/* Roots and the house ------------------------------------------------- */

/**
 * The home page's Imsouane windows: each a full screen cut onto a
 * photograph fixed to the viewport, so the pictures hold still while the
 * windows' edges slide past them. The village first, then the house, each
 * with its heading along the foot and its last word in terracotta.
 */
function RootsWindows({ locale }: Props) {
  const roots = COPY[locale].roots;
  const home = COPY[locale].home;
  const windows = [
    {
      id: "roots",
      src: "/assets/auction_1.jpg",
      alt: roots.alts[0],
      title: roots.title,
      body: roots.body,
    },
    {
      id: "since-2012",
      src: "/assets/surf_fuel.jpg",
      alt: home.alt,
      title: home.title,
      body: home.body,
    },
  ];

  return (
    <section className="page-section">
      {windows.map((w) => {
        const [lead, accent] = splitLast(w.title);
        return (
          <div key={w.id} id={w.id} className="place-window flex items-end">
            <div className="place-window-media">
              <Image
                src={w.src}
                alt={w.alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <div aria-hidden className="place-scrim place-scrim-deep absolute inset-0" />
            <div className="place-copy relative text-house-shell">
              <h2 className="max-w-[14ch] font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[1.02] tracking-[-0.03em] text-balance">
                {lead}
                <span className="text-house-terracotta-light">{accent}</span>
              </h2>
              <div className="mt-6 grid max-w-[60rem] gap-x-10 gap-y-4 min-[900px]:grid-cols-2">
                {w.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-pretty md:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}

/* Included and close ------------------------------------------------- */

function IncludedChapter({ locale }: Props) {
  const t = COPY[locale].included;
  return (
    <PackageIncluded
      id="whats-included"
      heading={t.heading}
      intro={t.intro}
      groups={t.groups}
      notes={t.notes}
    />
  );
}

function FoundationClose({ locale }: Props) {
  const pkg = packageBySlug("foundation", locale);
  const t = CLOSING[locale];
  return (
    <PackageClose
      id="ask"
      heading={t.heading}
      body={t.body}
      action={<AskPill locale={locale} onInk />}
      secondary={{
        href: localizeHref(pkg.secondary.href, locale),
        label: pkg.secondary.label,
      }}
      asideTitle={t.whatsapp}
      locale={locale}
    />
  );
}

/**
 * The Foundation, as its own page, in the home page's language.
 *
 * The hero is pinned and the rest of the page is one sand sheet that rises
 * over it, as on the home page; its top is where the navbar stops being
 * transparent (HERO_END_ID). The order follows the house's copy: who the
 * week is for and how it is taught, the evenings and the week around the
 * surfing, the village and the house, then the list of what is included,
 * once the reader knows what the list is a list of. `children` closes the
 * sheet, after the ask.
 */
export function FoundationPackage({
  locale = "en",
  children,
}: {
  locale?: Locale;
  children?: ReactNode;
}) {
  return (
    <>
      <FoundationHero locale={locale} />
      <HeroSheet>
        <LevelChapter locale={locale} />
        <FoundationMotto locale={locale} />
        <MethodChapter locale={locale} />
        <EveningsChapter locale={locale} />
        <WeekChapter locale={locale} />
        <RootsWindows locale={locale} />
        <IncludedChapter locale={locale} />
        <FoundationClose locale={locale} />
        {children}
      </HeroSheet>
    </>
  );
}
