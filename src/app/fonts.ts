import type { Metadata } from "next";
import { Be_Vietnam_Pro, JetBrains_Mono } from "next/font/google";
import { getPortalDictionary } from "@/modules/locale-dictionary";

export const beVietnamPro = Be_Vietnam_Pro({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "vietnamese"],
  variable: "--font-be-vietnam",
  display: "swap",
});

export const jetbrainsMono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin", "vietnamese"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const FONT_CLASS_NAMES = `${beVietnamPro.variable} ${jetbrainsMono.variable}`;

const homeMeta = getPortalDictionary("en").meta.pages.home;

export const DEFAULT_METADATA: Metadata = {
  metadataBase: new URL("https://hivemind-portal.vercel.app"),
  title: homeMeta.title,
  description: homeMeta.description,
  openGraph: {
    title: homeMeta.title,
    description: homeMeta.description,
    type: "website",
    images: [
      {
        url: "/media/brand/og-portal.png",
        width: 1200,
        height: 630,
        alt: homeMeta.title,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeMeta.title,
    description: homeMeta.description,
    images: ["/media/brand/og-portal.png"],
  },
};
