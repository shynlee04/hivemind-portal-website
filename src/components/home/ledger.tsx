import { ArrowUpRight } from "lucide-react";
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
    <section className="band band-sheet" data-testid="ledger-and-roadmap">
      <div className="container">
        <p className="section-kicker">{ledger.eyebrow}</p>
        <h2 className="section-heading">{ledger.heading}</h2>

        {/* Clean Swiss two-column ruled specification table */}
        <div
          className={styles.specTableGrid}
          role="region"
          aria-label={ledger.tableName}
        >
          {ledger.groups.map((group) => (
            <div key={group.label} className={styles.specColumn}>
              <h3 className={styles.specColLabel}>{group.label}</h3>
              <dl className={styles.specRows}>
                {group.rows.map((row) => (
                  <div key={`${row.kind}-${row.what}`} className={styles.specRow}>
                    <dt className={styles.specRowKind}>{row.kind}</dt>
                    <dd className={styles.specRowWhat}>{row.what}</dd>
                    <dd className={styles.specRowVal}>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        {/* Candid founder support & transparent disclosure */}
        <div className={styles.supportersBand} data-testid="supporters-panel">
          <div className={styles.supportersLeft}>
            <p className="section-kicker">{supporters.eyebrow}</p>
            <h3 className={styles.supportersHeading}>{supporters.heading}</h3>
            <p className={styles.supportersBody}>{supporters.body}</p>
            <div className={styles.supportersActions}>
              <a
                href={LINKS.kofi}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ink"
              >
                <span>{supporters.kofi}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={LINKS.buyMeACoffee}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <span>{supporters.bmc}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className={styles.referralsCol}>
            <p className={styles.referralsIntro}>{supporters.referralsIntro}</p>
            <div className={styles.referralLinks}>
              <a
                href={LINKS.freebuffReferral}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.referralLink}
              >
                <span>{supporters.referralFreebuff}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a
                href={LINKS.zaiReferral}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.referralLink}
              >
                <span>{supporters.referralZai}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
            <p className={styles.referralDisclosure}>{supporters.referralDisclosure}</p>
          </div>
        </div>

        {/* Sleek hairline-divided horizon strip — zero 4-card SaaS bloat */}
        <div className={styles.horizonBlock} data-testid="roadmap-section">
          <div className={styles.horizonHead}>
            <div>
              <p className="section-kicker">{roadmap.eyebrow}</p>
              <h3 className={styles.horizonHeading}>{roadmap.heading}</h3>
            </div>
            <p className={styles.horizonBody}>{roadmap.body}</p>
          </div>

          <div className={styles.horizonStrip}>
            {ROADMAP_ITEMS.map((item) => {
              const copy = roadmap.items[item.id];
              return (
                <article
                  key={item.id}
                  className={styles.horizonItem}
                  data-testid={`roadmap-item-${item.id}`}
                >
                  <div className={styles.horizonItemHead}>
                    <h4 className={styles.horizonItemTitle}>{copy.title}</h4>
                    <span className={styles.horizonTag}>{copy.badge}</span>
                  </div>
                  <p className={styles.horizonItemDesc}>{copy.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
