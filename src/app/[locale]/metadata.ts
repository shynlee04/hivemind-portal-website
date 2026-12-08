import type { Metadata } from "next";
import {
  getPortalDictionary,
  LocaleSchema,
  SUPPORTED_LOCALES,
} from "@/modules/locale-dictionary";

export function buildPageMetadata(
  rawLocale: string,
  page: "home" | "steward" | "substrate",
): Metadata {
  const parsed = LocaleSchema.safeParse(rawLocale);
  const locale = parsed.success ? parsed.data : "en";
  const meta = getPortalDictionary(locale).meta.pages[page];
  const canonicalPath = page === "home" ? `/${locale}` : `/${locale}/${page}`;
  const languages = Object.fromEntries(
    SUPPORTED_LOCALES.map((l) => [
      l,
      page === "home" ? `/${l}` : `/${l}/${page}`,
    ]),
  );

  return {
    metadataBase: new URL("https://hivemind-portal.vercel.app"),
    title: meta.title,
    description: meta.description,
    alternates: {
      canonical: canonicalPath,
      languages,
    },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: canonicalPath,
      locale: locale === "vi" ? "vi_VN" : "en_US",
      type: "website",
      images: [
        {
          url: "/media/brand/og-portal.png",
          width: 1200,
          height: 630,
          alt: meta.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/media/brand/og-portal.png"],
    },
  };
}
