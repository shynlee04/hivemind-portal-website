"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Locale, PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./site-header.module.css";

function HivemindMark() {
  return (
    <svg
      className={styles.mark}
      viewBox="0 0 28 28"
      width="22"
      height="22"
      aria-hidden="true"
      focusable="false"
    >
      <rect
        x="2"
        y="2"
        width="24"
        height="24"
        rx="6"
        fill="#131924"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1.2"
      />
      <path
        d="M14 6.5 L20.5 10.25 L20.5 17.75 L14 21.5 L7.5 17.75 L7.5 10.25 Z"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="1.5"
      />
      <circle cx="14" cy="14" r="3" fill="#FF6B2B" />
    </svg>
  );
}

export function SiteHeader({
  locale,
  nav,
  switchLabel,
}: {
  readonly locale: Locale;
  readonly nav: PortalDictionary["nav"];
  readonly switchLabel: string;
}) {
  const pathname = usePathname() || `/${locale}`;
  const [open, setOpen] = useState(false);

  const otherLocale: Locale = locale === "en" ? "vi" : "en";
  const switchedPath = /^\/(en|vi)(\/|$)/.test(pathname)
    ? pathname.replace(/^\/(en|vi)(\/|$)/, `/${otherLocale}$2`)
    : `/${otherLocale}`;
  const homeHref = `/${locale}`;

  const links = [
    { href: homeHref, label: nav.home, key: "home" },
    { href: `/${locale}/steward`, label: nav.steward, key: "steward" },
    { href: `/${locale}/substrate`, label: nav.substrate, key: "substrate" },
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <header className={styles.header}>
      <div className={`container ${styles.bar}`}>
        <Link href={homeHref} className={styles.brand} data-testid="nav-brand">
          <HivemindMark />
          <span>{nav.brand}</span>
          <span className={styles.versionTag}>0.7.1</span>
        </Link>

        <nav className={styles.nav} aria-label={nav.menu} data-testid="desktop-nav">
          {links.map((link) => (
            <Link
              key={link.key}
              href={link.href}
              className={styles.navLink}
              aria-current={isActive(link.href) ? "page" : undefined}
              data-active={isActive(link.href) ? "true" : undefined}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <Link
            href={switchedPath}
            className={styles.localeSwitch}
            data-testid="locale-switcher"
            aria-label={switchLabel}
          >
            <span data-active={locale === "en" ? "true" : undefined}>EN</span>
            <span className={styles.localeSep} aria-hidden="true">/</span>
            <span data-active={locale === "vi" ? "true" : undefined}>VI</span>
          </Link>

          <Link
            href={`${homeHref}#install`}
            className={`btn btn-primary ${styles.installBtn}`}
            data-testid="header-install-cta"
          >
            {nav.install}
          </Link>

          <button
            type="button"
            className={styles.menuButton}
            aria-expanded={open}
            aria-label={open ? nav.close : nav.menu}
            data-testid="mobile-menu-toggle"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            <span>{open ? nav.close : nav.menu}</span>
          </button>
        </div>
      </div>

      {open ? (
        <nav
          className={styles.phoneNav}
          aria-label={nav.menu}
          data-testid="mobile-nav"
        >
          <div className={`container ${styles.phoneNavInner}`}>
            {links.map((link) => (
              <Link
                key={link.key}
                href={link.href}
                className={styles.phoneLink}
                aria-current={isActive(link.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={`${homeHref}#install`}
              className={styles.phoneLink}
              onClick={() => setOpen(false)}
            >
              {nav.install}
            </Link>
            <Link
              href={switchedPath}
              className={styles.phoneLink}
              onClick={() => setOpen(false)}
            >
              {switchLabel}
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
