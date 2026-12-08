import { Coffee, Compass, ExternalLink, Heart } from "lucide-react";
import { LINKS, ROADMAP_ITEMS } from "@/modules/ecosystem";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./home.module.css";

export function HomeLedger({
  dict,
}: {
  readonly dict: PortalDictionary;
}) {
  const { ledger, supporters, roadmap } = dict.home;

  return (
    <section className="section" data-testid="ledger-and-roadmap">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow-dot eyebrow-dot--verified" aria-hidden="true" />
          {ledger.eyebrow}
        </p>
        <h2 className="section-heading">{ledger.heading}</h2>

        <div
          className={styles.ledgerGrid}
          role="region"
          aria-label={ledger.tableName}
        >
          {ledger.groups.map((group) => (
            <div key={group.label} className={styles.ledgerGroup}>
              <h3 className={styles.ledgerGroupTitle}>{group.label}</h3>
              <dl className={styles.ledgerRows}>
                {group.rows.map((row) => (
                  <div key={`${row.kind}-${row.what}`} className={styles.ledgerRow}>
                    <dt className={styles.ledgerKind}>{row.kind}</dt>
                    <dd className={styles.ledgerWhat}>{row.what}</dd>
                    <dd className={styles.ledgerValue}>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <div className={styles.supportersPanel} data-testid="supporters-panel">
          <div className={styles.supportersCopy}>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {supporters.eyebrow}
            </p>
            <h3 className={styles.supportersTitle}>{supporters.heading}</h3>
            <p className={styles.supportersBody}>{supporters.body}</p>
            <div className={styles.supportersActions}>
              <a
                href={LINKS.kofi}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Heart size={15} aria-hidden="true" />
                <span>{supporters.kofi}</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
              <a
                href={LINKS.buyMeACoffee}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Coffee size={15} aria-hidden="true" />
                <span>{supporters.bmc}</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.referralsBox}>
            <p className={styles.referralsIntro}>{supporters.referralsIntro}</p>
            <div className={styles.referralLinks}>
              <a
                href={LINKS.freebuffReferral}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.referralLink}
              >
                <span>{supporters.referralFreebuff}</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
              <a
                href={LINKS.zaiReferral}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.referralLink}
              >
                <span>{supporters.referralZai}</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>
            <p className={styles.referralDisclosure}>{supporters.referralDisclosure}</p>
          </div>
        </div>

        <div className={styles.roadmapBlock} data-testid="roadmap-section">
          <p className="eyebrow">
            <span className="eyebrow-dot eyebrow-dot--substrate" aria-hidden="true" />
            {roadmap.eyebrow}
          </p>
          <h3 className={styles.roadmapHeading}>{roadmap.heading}</h3>
          <p className={styles.roadmapBody}>{roadmap.body}</p>

          <div className={styles.roadmapGrid}>
            {ROADMAP_ITEMS.map((item) => {
              const copy = roadmap.items[item.id];
              return (
                <article
                  key={item.id}
                  className={styles.roadmapCard}
                  data-testid={`roadmap-item-${item.id}`}
                >
                  <div className={styles.roadmapCardHead}>
                    <Compass size={16} aria-hidden="true" className={styles.iconSubstrate} />
                    <span className="mono-chip">{copy.badge}</span>
                  </div>
                  <h4 className={styles.roadmapCardTitle}>{copy.title}</h4>
                  <p className={styles.roadmapCardDesc}>{copy.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
