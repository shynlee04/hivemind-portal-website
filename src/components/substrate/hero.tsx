import { ArrowUpRight } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { PRODUCTS } from "@/modules/ecosystem";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import { getSubstrateShotById } from "@/modules/media-catalog";
import styles from "./substrate.module.css";

export function SubstrateHero({
  dict,
}: {
  readonly dict: PortalDictionary;
}) {
  const hero = dict.substrate.hero;
  const heroShot = getSubstrateShotById("trajectory");
  const shotMeta = dict.common.substrateShots.trajectory;

  return (
    <section className={`${styles.hero} studio-enter`} data-testid="substrate-hero">
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroCopy}>
          <p className={styles.heroMeta}>{hero.eyebrow}</p>

          <h1 className={styles.heroTitle} aria-label={hero.accessibleHeadline}>
            <span>{hero.line1}</span>
            <span>{hero.line2}</span>
          </h1>

          <p className={styles.heroSupport}>{hero.support}</p>

          <p className={styles.disclosureLine} data-testid="substrate-disclosure">
            {hero.disclosure}
          </p>

          <div className={styles.installBox}>
            <div className={styles.installCode}>
              <span className={styles.promptPrefix} aria-hidden="true">
                $
              </span>
              <code>{hero.installCommand}</code>
            </div>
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
              href={PRODUCTS.substrate.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ink"
            >
              <span>{dict.common.github}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={PRODUCTS.substrate.npmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <span>{dict.common.npm}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <p className={styles.installNote}>{hero.installNote}</p>
        </div>

        <div className={styles.heroMedia}>
          <div className={styles.windowFrame}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={heroShot.path}
              alt={shotMeta.alt}
              width={heroShot.width}
              height={heroShot.height}
              className={styles.windowImg}
            />
          </div>

          <dl className={styles.heroMetrics}>
            <div className={styles.heroMetric}>
              <dt>Strict MCP Tools</dt>
              <dd>{PRODUCTS.substrate.mcpToolCount}</dd>
            </div>
            <div className={styles.heroMetric}>
              <dt>MemPalace Halls</dt>
              <dd>8</dd>
            </div>
            <div className={styles.heroMetric}>
              <dt>Local Vector Dim</dt>
              <dd>384</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
