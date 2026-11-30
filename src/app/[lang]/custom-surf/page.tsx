import type { Metadata } from "next";

import { CustomSurfPackage } from "@/features/packages/components/custom-surf-package";
import { OtherPackagesSection } from "@/features/packages/components/other-packages-section";
import { packageBySlug } from "@/features/packages/data/packages";
import { asLocale, localeAlternates } from "@/lib/i18n/locale";
import { openGraphFor } from "@/lib/i18n/metadata";

type Props = { params: Promise<{ lang: string }> };

const META = {
  en: {
    title: "The Original Stay with Surf Activities",
    description:
      "Start with The Original Stay in Imsouane and add the surf activities you choose with Imsouane Surf Academy, at the public activity price, billed separately.",
  },
  fr: {
    title: "The Original Stay avec des activités surf",
    description:
      "Pars de The Original Stay à Imsouane et ajoute les activités surf éligibles d'Imsouane Surf Academy, au tarif public de l'activité, facturées séparément.",
  },
} as const;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = asLocale((await params).lang);
  return {
    ...META[locale],
    alternates: localeAlternates("/custom-surf", locale),
    openGraph: openGraphFor("/custom-surf", locale, "/og/custom-surf.jpg"),
  };
}

/**
 * Custom Surf, in the home page's language: the book button in the hero
 * and the close goes straight to Custom Surf in the shop. The other
 * products close the sheet that rises over the hero.
 */
export default async function CustomSurfPage({ params }: Props) {
  const locale = asLocale((await params).lang);
  const pkg = packageBySlug("custom-surf", locale);

  return (
    <main id="main" className="flex flex-1 flex-col">
      <CustomSurfPackage locale={locale}>
        <OtherPackagesSection current={pkg.slug} ground="shell" locale={locale} />
      </CustomSurfPackage>
    </main>
  );
}
