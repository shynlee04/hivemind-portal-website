import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./home.module.css";

export function ComplianceSection({
  compliance,
}: {
  readonly compliance: PortalDictionary["home"]["compliance"];
}) {
  const { comparison, tosBanner } = compliance;

  return (
    <section className="band band-canvas" data-testid="compliance-section">
      <div className="container">
        <div className={styles.editorialSplitHead}>
          <div>
            <p className="section-kicker">{compliance.eyebrow}</p>
            <h2 className="section-heading">{compliance.heading}</h2>
          </div>
          <p className={styles.editorialLead}>{compliance.body}</p>
        </div>

        {/* Pure Swiss typographic architectural diff — zero boxed card clichés */}
        <div className={styles.diffColumns}>
          <article className={styles.diffColLegacy}>
            <div className={styles.diffColHead}>
              <h3 className={styles.diffColTitle}>{comparison.legacyTitle}</h3>
              <span className={styles.diffStatusMuted}>{comparison.legacyVersion}</span>
            </div>
            <p className={styles.diffBigNum} aria-hidden="true">
              11
            </p>
            <ul className={styles.diffList}>
              {comparison.legacyPoints.map((point) => (
                <li key={point} className={styles.diffItemLegacy}>
                  {point}
                </li>
              ))}
            </ul>
          </article>

          <article className={styles.diffColCurrent}>
            <div className={styles.diffColHead}>
              <h3 className={styles.diffColTitle}>{comparison.currentTitle}</h3>
              <span className={styles.diffStatusCobalt}>{comparison.currentVersion}</span>
            </div>
            <p className={styles.diffBigNumCobalt} aria-hidden="true">
              3
            </p>
            <ul className={styles.diffList}>
              {comparison.currentPoints.map((point) => (
                <li key={point} className={styles.diffItemCurrent}>
                  {point}
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Clean architectural ToS Section 6 stance — hairline ruled white sheet */}
        <aside className={styles.tosSheet} data-testid="tos-compliance-banner">
          <div className={styles.tosBadgeCol}>
            <span className={styles.tosDateTag}>{tosBanner.badge}</span>
          </div>
          <div className={styles.tosCopyCol}>
            <h3 className={styles.tosTitle}>{tosBanner.title}</h3>
            <p className={styles.tosBody}>{tosBanner.body}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}
