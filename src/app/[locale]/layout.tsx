import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { LocaleHtmlSync } from "@/components/locale-html-sync";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import {
  getPortalDictionary,
  LocaleSchema,
  SUPPORTED_LOCALES,
  type Locale,
} from "@/modules/locale-dictionary";
import { DEFAULT_METADATA, FONT_CLASS_NAMES } from "../fonts";
import "../globals.css";

export const dynamicParams = false;
export const metadata: Metadata = DEFAULT_METADATA;

export function generateStaticParams() {
  return SUPPORTED_LOCALES.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  readonly children: ReactNode;
  readonly params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const parsed = LocaleSchema.safeParse(rawLocale);
  if (!parsed.success) notFound();
  const locale: Locale = parsed.data;
  const dict = getPortalDictionary(locale);

  return (
    <html lang={locale} className={FONT_CLASS_NAMES}>
      <body>
        <LocaleHtmlSync locale={locale} />
        <div id="top" lang={locale}>
          <a href="#main-content" className="skip-link">
            {dict.nav.skip}
          </a>
          <SiteHeader
            locale={locale}
            nav={dict.nav}
            switchLabel={dict.meta.switchLocaleLabel}
          />
          <main id="main-content">{children}</main>
          <SiteFooter locale={locale} footer={dict.footer} />
        </div>
      </body>
    </html>
  );
}
