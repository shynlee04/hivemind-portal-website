import { CheckCircle2, ShieldCheck, XCircle } from "lucide-react";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./home.module.css";

export function ComplianceSection({
  compliance,
}: {
  readonly compliance: PortalDictionary["home"]["compliance"];
}) {
  const { comparison, tosBanner } = compliance;

  return (
    <section className="section section-elevated" data-testid="compliance-section">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow-dot eyebrow-dot--verified" aria-hidden="true" />
          {compliance.eyebrow}
        </p>
        <h2 className="section-heading">{compliance.heading}</h2>
        <p className="section-body">{compliance.body}</p>

        <div className={styles.comparisonGrid}>
          <article className={`${styles.compareCard} ${styles.compareCardLegacy}`}>
            <div className={styles.compareHead}>
              <h3 className={styles.compareTitle}>{comparison.legacyTitle}</h3>
              <span className="mono-chip">{comparison.legacyVersion}</span>
            </div>
            <ul className={styles.compareList}>
              {comparison.legacyPoints.map((point) => (
                <li key={point} className={styles.compareItem}>
                  <XCircle size={16} aria-hidden="true" className={styles.iconMuted} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className={`${styles.compareCard} ${styles.compareCardCurrent}`}>
            <div className={styles.compareHead}>
              <h3 className={styles.compareTitle}>{comparison.currentTitle}</h3>
              <span className="mono-chip mono-chip--steward">
                {comparison.currentVersion}
              </span>
            </div>
            <ul className={styles.compareList}>
              {comparison.currentPoints.map((point) => (
                <li key={point} className={styles.compareItem}>
                  <CheckCircle2 size={16} aria-hidden="true" className={styles.iconVerified} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <aside className={styles.tosBanner} data-testid="tos-compliance-banner">
          <div className={styles.tosIconWrap} aria-hidden="true">
            <ShieldCheck size={22} />
          </div>
          <div>
            <span className="mono-chip mono-chip--verified">{tosBanner.badge}</span>
            <h3 className={styles.tosTitle}>{tosBanner.title}</h3>
            <p className={styles.tosBody}>{tosBanner.body}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
