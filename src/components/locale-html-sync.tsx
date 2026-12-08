"use client";

import { useEffect } from "react";
import type { Locale } from "@/modules/locale-dictionary";

export function LocaleHtmlSync({ locale }: { readonly locale: Locale }) {
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return null;
}
