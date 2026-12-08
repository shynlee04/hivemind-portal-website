import { ExternalLink, Terminal } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { PRODUCTS } from "@/modules/ecosystem";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./steward.module.css";

export function StewardHero({
  dict,
}: {
  readonly dict: PortalDictionary;
}) {
  const hero = dict.steward.hero;

  return (
    <section className={styles.hero} data-testid="steward-hero">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          {hero.eyebrow}
        </p>

        <h1 className={styles.heroTitle} aria-label={hero.accessibleHeadline}>
          <span>{hero.line1}</span>{" "}
          <span className={styles.heroTitleAccent}>{hero.line2}</span>
        </h1>

        <p className={styles.heroSupport}>{hero.support}</p>

        <div className={styles.installRow}>
          <div className={styles.installBox}>
            <Terminal size={15} aria-hidden="true" className={styles.installIcon} />
            <code>{hero.installCommand}</code>
            <CopyButton
              text={hero.installCommand}
              label={dict.common.copy}
              copiedLabel={dict.common.copied}
              ariaLabel={dict.common.copyAria}
              className={styles.copyBtn}
              testId="steward-copy-install"
            />
          </div>

          <div className={styles.heroLinks}>
            <a
              href={PRODUCTS.steward.npmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <span>{dict.common.npm}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a
              href={PRODUCTS.steward.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <span>{dict.common.github}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className={styles.installNote}>{hero.installNote}</p>
      </div>
    </section>
  );
}
