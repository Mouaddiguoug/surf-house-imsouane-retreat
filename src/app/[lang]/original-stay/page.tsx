import type { Metadata } from "next";

import { OriginalStayPackage } from "@/features/packages/components/original-stay-package";
import { OtherPackagesSection } from "@/features/packages/components/other-packages-section";
import { packageBySlug } from "@/features/packages/data/packages";
import { asLocale, localeAlternates } from "@/lib/i18n/locale";
import { openGraphFor } from "@/lib/i18n/metadata";

type Props = { params: Promise<{ lang: string }> };

const META = {
  en: {
    title: "The Original Stay — Accommodation and Half-Board in Imsouane",
    description:
      "Accommodation and half-board at the House in Imsouane, with a complimentary daily Sunset Tea, from €45 for the minimum three-night stay. Academy activities are optional and billed separately.",
  },
  fr: {
    title: "The Original Stay — Hébergement et demi-pension à Imsouane",
    description:
      "L'hébergement et la demi-pension à la House d'Imsouane, avec le Sunset Tea offert chaque jour, à partir de 45 € pour le séjour minimum de trois nuits. Les activités Academy sont facultatives et facturées séparément.",
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).lang);
  return {
    ...META[locale],
    alternates: localeAlternates("/original-stay", locale),
    openGraph: openGraphFor("/original-stay", locale, "/og/original-stay.jpg"),
  };
}

/**
 * The Original Stay, in the home page's language. The other products close
 * the sheet that rises over the hero.
 */
export default async function OriginalStayPage({ params }: Props) {
  const locale = asLocale((await params).lang);
  const pkg = packageBySlug("original-stay", locale);

  return (
    <main id="main" className="flex flex-1 flex-col">
      <OriginalStayPackage locale={locale}>
        <OtherPackagesSection current={pkg.slug} ground="shell" locale={locale} />
      </OriginalStayPackage>
    </main>
  );
}
