import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./substrate.module.css";

export function ArchitectureSection({
  architecture,
}: {
  readonly architecture: PortalDictionary["substrate"]["architecture"];
}) {
  return (
    <section className="band band-sheet" data-testid="substrate-architecture">
      <div className="container">
        <p className="section-kicker">{architecture.eyebrow}</p>
        <h2 className="section-heading">{architecture.heading}</h2>
        <p className="section-body">{architecture.body}</p>

        <div className={styles.archGrid}>
          <div className={styles.storageBlock}>
            <h3 className={styles.subHeading}>{architecture.storageTitle}</h3>
            <pre className={styles.storagePre}>
              <code>{architecture.storageLines.join("\n")}</code>
            </pre>
          </div>

          <div className={styles.hallsBlock}>
            <h3 className={styles.subHeading}>{architecture.hallsTitle}</h3>
            <ol className={styles.hallsGrid}>
              {architecture.halls.map((hall, index) => (
                <li key={hall} className={styles.hallRow}>
                  <span className={styles.hallIndex}>{index + 1}</span>
                  <code>{hall}</code>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className={styles.guaranteesStrip}>
          {architecture.guarantees.map((item) => (
            <article
              key={item.title}
              className={styles.guaranteeCol}
              data-highlighted={item.on ? "true" : "false"}
            >
              <h3 className={styles.guaranteeTitle}>{item.title}</h3>
              <p className={styles.guaranteeDetail}>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
