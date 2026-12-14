import { ShieldAlert } from "lucide-react";
import { CopyButton } from "@/components/copy-button";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./steward.module.css";

export function StewardConfig({
  config,
  common,
}: {
  readonly config: PortalDictionary["steward"]["config"];
  readonly common: PortalDictionary["common"];
}) {
  return (
    <section className="band band-sheet" data-testid="steward-config">
      <div className="container">
        <p className="section-kicker">{config.eyebrow}</p>
        <h2 className="section-heading">{config.heading}</h2>
        <p className="section-body">{config.body}</p>

        <div className={styles.configGrid}>
          <div className={styles.configBlock}>
            <div className={styles.configHead}>
              <h3 className={styles.configTitle}>{config.snippetTitle}</h3>
              <CopyButton
                text={config.snippetJson}
                label={common.copy}
                copiedLabel={common.copied}
                ariaLabel={common.copyAria}
                className={styles.codeCopyBtn}
              />
            </div>
            <pre className={styles.codePre}>
              <code>{config.snippetJson}</code>
            </pre>
          </div>

          <div className={styles.configStack}>
            <div className={styles.configBlock}>
              <div className={styles.configHead}>
                <h3 className={styles.configTitle}>{config.disableTitle}</h3>
                <CopyButton
                  text={config.disableJson}
                  label={common.copy}
                  copiedLabel={common.copied}
                  ariaLabel={common.copyAria}
                  className={styles.codeCopyBtn}
                />
              </div>
              <p className={styles.configDesc}>{config.disableBody}</p>
              <pre className={styles.codePre}>
                <code>{config.disableJson}</code>
              </pre>
            </div>

            <div className={styles.configBlock}>
              <div className={styles.configHead}>
                <h3 className={styles.configTitle}>{config.envBypassLabel}</h3>
                <CopyButton
                  text={config.envBypassCmd}
                  label={common.copy}
                  copiedLabel={common.copied}
                  ariaLabel={common.copyAria}
                  className={styles.codeCopyBtn}
                />
              </div>
              <pre className={styles.codePre}>
                <code>{config.envBypassCmd}</code>
              </pre>
            </div>
          </div>
        </div>

        <aside
          className={styles.credentialGuard}
          data-testid="credential-guard-callout"
        >
          <span className={styles.credentialGuardIcon} aria-hidden="true">
            <ShieldAlert size={16} />
          </span>
          <div className={styles.credentialGuardCopy}>
            <h3 className={styles.credentialGuardTitle}>
              {config.credentialGuardTitle}
            </h3>
            <p className={styles.credentialGuardBody}>
              {config.credentialGuardBody}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
