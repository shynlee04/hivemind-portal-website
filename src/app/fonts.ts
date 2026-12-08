import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  IBM_Plex_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { getPortalDictionary } from "@/modules/locale-dictionary";

export const bricolageGrotesque = Bricolage_Grotesque({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin", "vietnamese"],
  variable: "--font-display",
  display: "swap",
});

export const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: "swap",
});

export const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "600"],
  subsets: ["latin", "vietnamese"],
  variable: "--font-mono",
  display: "swap",
});

export const FONT_CLASS_NAMES = `${bricolageGrotesque.variable} ${plusJakartaSans.variable} ${ibmPlexMono.variable}`;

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
