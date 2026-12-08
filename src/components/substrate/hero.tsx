import { ExternalLink, Info, Terminal } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { PRODUCTS } from "@/modules/ecosystem";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./substrate.module.css";

export function SubstrateHero({
  dict,
}: {
  readonly dict: PortalDictionary;
}) {
  const hero = dict.substrate.hero;

  return (
    <section className={styles.hero} data-testid="substrate-hero">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow-dot eyebrow-dot--substrate" aria-hidden="true" />
          {hero.eyebrow}
        </p>

        <h1 className={styles.heroTitle} aria-label={hero.accessibleHeadline}>
          <span>{hero.line1}</span>{" "}
          <span className={styles.heroTitleAccent}>{hero.line2}</span>
        </h1>

        <p className={styles.heroSupport}>{hero.support}</p>

        <p className={styles.disclosureBanner} data-testid="substrate-disclosure">
          <Info size={16} aria-hidden="true" className={styles.disclosureIcon} />
          <span>{hero.disclosure}</span>
        </p>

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
              testId="substrate-copy-install"
            />
          </div>

          <div className={styles.heroLinks}>
            <a
              href={PRODUCTS.substrate.npmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <span>{dict.common.npm}</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
            <a
              href={PRODUCTS.substrate.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-substrate"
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
