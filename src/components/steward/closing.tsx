import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { PRODUCTS } from "@/modules/ecosystem";
import type { Locale, PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./steward.module.css";

export function StewardClosing({
  closing,
  locale,
}: {
  readonly closing: PortalDictionary["steward"]["closing"];
  readonly locale: Locale;
}) {
  return (
    <section className="section section-elevated" data-testid="steward-closing">
      <div className={`container ${styles.closingBox}`}>
        <div>
          <h2 className={styles.closingTitle}>
            <span>{closing.line1}</span>{" "}
            <span className={styles.heroTitleAccent}>{closing.line2}</span>
          </h2>
          <p className={styles.closingBody}>{closing.body}</p>
        </div>

        <div className={styles.closingActions}>
          <Link href={`/${locale}#install`} className="btn btn-primary">
            <span>{closing.primary}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a
            href={PRODUCTS.steward.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <span>{closing.secondary}</span>
            <ExternalLink size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
