import { ExternalLink, Shield } from "lucide-react";
import { PRODUCTS } from "@/modules/ecosystem";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./substrate.module.css";

export function SubstrateClosing({
  closing,
}: {
  readonly closing: PortalDictionary["substrate"]["closing"];
}) {
  return (
    <section className="section section-elevated" data-testid="substrate-closing">
      <div className={`container ${styles.closingBox}`}>
        <div>
          <h2 className={styles.closingTitle}>
            <span>{closing.line1}</span>{" "}
            <span className={styles.heroTitleAccent}>{closing.line2}</span>
          </h2>
          <p className={styles.closingBody}>{closing.body}</p>
          <p className={styles.privacyNote}>
            <Shield size={14} aria-hidden="true" className={styles.iconVerified} />
            <span>{closing.privacy}</span>
          </p>
        </div>

        <a
          href={PRODUCTS.substrate.issuesUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-substrate"
        >
          <span>{closing.button}</span>
          <ExternalLink size={14} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
