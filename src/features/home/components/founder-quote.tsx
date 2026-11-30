import type { Locale } from "@/lib/i18n/locale";

/**
 * The founder's line. He said it in French, so it stays in French on both
 * sites, marked `lang="fr"`; only the attribution is translated. The
 * spaces inside the guillemets are non-breaking, as French typesetting
 * wants, so a guillemet never ends up alone on a line.
 */
const QUOTE = "« Le surf nous rassemble, l’océan nous enseigne. »";

const BY = {
  en: "Toufik, founder of Imsouane Surf House",
  fr: "Toufik, fondateur d’Imsouane Surf House",
} as const satisfies Record<Locale, string>;

/** The yaz (ⵣ), the Amazigh sign, drawn rather than typed. */
export function Yaz({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      aria-hidden
      className={className}
    >
      <path d="M12 2v20" />
      <path d="M5 3c0 5 3 8.5 7 8.5S19 8 19 3" />
      <path d="M5 21c0-5 3-8.5 7-8.5s7 3.5 7 8.5" />
    </svg>
  );
}

/**
 * A pause after the Original Stay: the founder's line on a full-width
 * band of deep ocean, set large in the display italic and centred, under the yaz between two rules, with his
 * name beneath in small capitals.
 */
export function FounderQuote({ locale }: { locale: Locale }) {
  return (
    <section aria-label={BY[locale]} className="page-section">
      <figure className="flex flex-col items-center bg-house-ocean-deep px-[var(--gutter)] py-14 text-center text-house-shell md:py-16 lg:py-20">
        <div
          aria-hidden
          className="flex items-center gap-5 text-house-terracotta-light"
        >
          <span className="h-px w-16 bg-house-shell/30 md:w-20" />
          <Yaz className="size-6" />
          <span className="h-px w-16 bg-house-shell/30 md:w-20" />
        </div>
        <blockquote
          lang="fr"
          className="mt-7 max-w-[24ch] font-display text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-balance italic md:mt-8 lg:max-w-none"
        >
          <p>{QUOTE}</p>
        </blockquote>
        <figcaption className="mt-6 text-xs font-semibold tracking-[0.24em] text-balance text-house-shell/75 uppercase md:mt-7 md:text-sm">
          {BY[locale]}
        </figcaption>
      </figure>
    </section>
  );
}
