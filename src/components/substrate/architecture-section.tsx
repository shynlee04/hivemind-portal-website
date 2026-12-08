import { CheckCircle2, Database, Layers } from "lucide-react";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./substrate.module.css";

export function ArchitectureSection({
  architecture,
}: {
  readonly architecture: PortalDictionary["substrate"]["architecture"];
}) {
  return (
    <section className="section section-elevated" data-testid="substrate-architecture">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow-dot eyebrow-dot--substrate" aria-hidden="true" />
          {architecture.eyebrow}
        </p>
        <h2 className="section-heading">{architecture.heading}</h2>
        <p className="section-body">{architecture.body}</p>

        <div className={styles.archGrid}>
          <div className={styles.storageCard}>
            <div className={styles.cardHead}>
              <Database size={16} aria-hidden="true" className={styles.iconSubstrate} />
              <h3>{architecture.storageTitle}</h3>
            </div>
            <pre className={styles.storagePre}>
              <code>{architecture.storageLines.join("\n")}</code>
            </pre>
          </div>

          <div className={styles.hallsCard}>
            <div className={styles.cardHead}>
              <Layers size={16} aria-hidden="true" className={styles.iconSubstrate} />
              <h3>{architecture.hallsTitle}</h3>
            </div>
            <ol className={styles.hallsGrid}>
              {architecture.halls.map((hall, index) => (
                <li key={hall} className={styles.hallChip}>
                  <span className={styles.hallNum}>{String(index + 1).padStart(2, "0")}</span>
                  <code>{hall}</code>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className={styles.guaranteesGrid}>
          {architecture.guarantees.map((item) => (
            <article
              key={item.title}
              className={styles.guaranteeCard}
              data-highlighted={item.on ? "true" : "false"}
            >
              <div className={styles.guaranteeHead}>
                <CheckCircle2
                  size={16}
                  aria-hidden="true"
                  className={item.on ? styles.iconVerified : styles.iconSubstrate}
                />
                <h3>{item.title}</h3>
              </div>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
