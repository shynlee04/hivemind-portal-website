import { ArrowUp, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { LINKS, PRODUCTS } from "@/modules/ecosystem";
import type { Locale, PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./site-footer.module.css";

export function SiteFooter({
  locale,
  footer,
}: {
  readonly locale: Locale;
  readonly footer: PortalDictionary["footer"];
}) {
  const columns: ReadonlyArray<{
    readonly label: string;
    readonly links: ReadonlyArray<{
      readonly href: string;
      readonly text: string;
      readonly external?: boolean;
    }>;
  }> = [
    {
      label: footer.columns.plugins,
      links: [
        { href: `/${locale}/steward`, text: footer.links.steward },
        { href: `/${locale}/substrate`, text: footer.links.substrate },
      ],
    },
    {
      label: footer.columns.install,
      links: [
        { href: PRODUCTS.steward.npmUrl, text: footer.links.stewardNpm, external: true },
        { href: PRODUCTS.substrate.npmUrl, text: footer.links.substrateNpm, external: true },
      ],
    },
    {
      label: footer.columns.source,
      links: [
        { href: PRODUCTS.steward.repoUrl, text: footer.links.stewardGithub, external: true },
        { href: PRODUCTS.substrate.repoUrl, text: footer.links.substrateGithub, external: true },
      ],
    },
    {
      label: footer.columns.watch,
      links: [
        { href: LINKS.video, text: footer.links.video, external: true },
        { href: LINKS.channel, text: footer.links.channel, external: true },
      ],
    },
    {
      label: footer.columns.support,
      links: [
        { href: LINKS.kofi, text: footer.links.kofi, external: true },
        { href: LINKS.buyMeACoffee, text: footer.links.bmc, external: true },
      ],
    },
  ];

  return (
    <footer className={styles.footer} data-testid="site-footer">
      <div className="container">
        <div className={styles.topBand}>
          <div className={styles.brandCol}>
            <p className={styles.brandName}>Hivemind</p>
            <p className={styles.tagline}>{footer.tagline}</p>
          </div>
          <p className={styles.roadmapNote}>{footer.roadmapNote}</p>
        </div>

        <div className={styles.columns}>
          {columns.map((column) => (
            <div key={column.label} className={styles.column}>
              <h3 className={styles.columnLabel}>{column.label}</h3>
              <ul className={styles.linkList}>
                {column.links.map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.link}
                      >
                        <span>{link.text}</span>
                        <ArrowUpRight size={13} aria-hidden="true" className={styles.extIcon} />
                      </a>
                    ) : (
                      <Link href={link.href} className={styles.link}>
                        <span>{link.text}</span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className={styles.referral}>
          {footer.referralBefore}{" "}
          <a
            href={LINKS.freebuffReferral}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.inlineLink}
          >
            {footer.referralFreebuff}
          </a>{" "}
          {footer.referralMiddle}{" "}
          <a
            href={LINKS.zaiReferral}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.inlineLink}
          >
            {footer.referralZai}
          </a>{" "}
          {footer.referralAfter}
        </p>

        <div className={styles.lastRow}>
          <p className={styles.copyright}>{footer.copyright}</p>
          <a href="#top" className={styles.topButton}>
            <ArrowUp size={14} aria-hidden="true" />
            <span>{footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
