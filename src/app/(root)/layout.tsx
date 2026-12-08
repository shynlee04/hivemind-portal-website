import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DEFAULT_METADATA, FONT_CLASS_NAMES } from "../fonts";
import "../globals.css";

export const metadata: Metadata = DEFAULT_METADATA;

export default function RootGroupLayout({
  children,
}: {
  readonly children: ReactNode;
}) {
  return (
    <html lang="en" className={FONT_CLASS_NAMES}>
      <body>{children}</body>
    </html>
  );
}
