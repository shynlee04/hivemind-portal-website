import { ArrowUpRight } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import { HARNESSES, PRODUCTS } from "@/modules/ecosystem";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import { getStewardShotById } from "@/modules/media-catalog";
import styles from "./steward.module.css";

export function StewardHero({
  dict,
}: {
  readonly dict: PortalDictionary;
}) {
  const hero = dict.steward.hero;
  const tuiPicker = getStewardShotById("tui-picker");

  return (
    <section className={`${styles.hero} studio-enter`} data-testid="steward-hero">
      <div className={`container ${styles.heroGrid}`}>
        <div className={styles.heroCopy}>
          <p className={styles.heroMeta}>{hero.eyebrow}</p>

          <h1 className={styles.heroTitle} aria-label={hero.accessibleHeadline}>
            <span>{hero.line1}</span>
            <span>{hero.line2}</span>
          </h1>

          <p className={styles.heroSupport}>{hero.support}</p>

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
              testId="steward-copy-install"
            />
          </div>

          <div className={styles.heroLinks}>
            <a
              href={PRODUCTS.steward.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ink"
            >
              <span>{dict.common.github}</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <a
              href={PRODUCTS.steward.npmUrl}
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
              src={tuiPicker.path}
              alt={dict.common.stewardShots["tui-picker"].alt}
              width={tuiPicker.width}
              height={tuiPicker.height}
              className={styles.windowImg}
            />
          </div>

          <dl className={styles.heroMetrics} data-testid="steward-hero-metrics">
            <div className={styles.heroMetric}>
              <dt>{hero.metrics.harnesses}</dt>
              <dd>{HARNESSES.length}</dd>
            </div>
            <div className={styles.heroMetric}>
              <dt>{hero.metrics.runtimeDeps}</dt>
              <dd>{PRODUCTS.steward.runtimeDeps}</dd>
            </div>
            <div className={styles.heroMetric}>
              <dt>{hero.metrics.protectedAnchors}</dt>
              <dd>{PRODUCTS.steward.protectedAnchors}</dd>
            </div>
            <div className={styles.heroMetric}>
              <dt>{hero.metrics.holScan}</dt>
              <dd>{PRODUCTS.steward.holScanScore}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
