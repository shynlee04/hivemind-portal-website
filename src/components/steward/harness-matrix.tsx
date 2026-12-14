import { HARNESSES } from "@/modules/ecosystem";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./steward.module.css";

export function HarnessMatrix({
  matrix,
}: {
  readonly matrix: PortalDictionary["steward"]["matrix"];
}) {
  return (
    <section className="band band-canvas" data-testid="steward-harness-matrix">
      <div className="container">
        <p className="section-kicker">{matrix.eyebrow}</p>
        <h2 className="section-heading">{matrix.heading}</h2>
        <p className="section-body">{matrix.body}</p>

        <div className={styles.tableScroll}>
          <table className={styles.matrixTable}>
            <thead>
              <tr>
                <th>{matrix.columns.provider}</th>
                <th>{matrix.columns.delegate}</th>
                <th>{matrix.columns.aliases}</th>
                <th>{matrix.columns.isolation}</th>
                <th>{matrix.columns.resolution}</th>
                <th>{matrix.columns.baseline}</th>
                <th>{matrix.columns.signIn}</th>
              </tr>
            </thead>
            <tbody>
              {HARNESSES.map((harness) => (
                <tr key={harness.id} data-testid={`matrix-row-${harness.id}`}>
                  <td>
                    <div className={styles.providerCell}>
                      <strong>{harness.name}</strong>
                      <code>{harness.providerId}</code>
                    </div>
                  </td>
                  <td>
                    <code className={styles.monoStrong}>{harness.delegateAgent}</code>
                  </td>
                  <td>
                    <div className={styles.aliasStack}>
                      {harness.configAliases.map((alias) => (
                        <code key={alias} className={styles.aliasText}>
                          {alias}
                        </code>
                      ))}
                    </div>
                  </td>
                  <td>
                    <code
                      className={styles.isolationBadge}
                      data-testid={`matrix-isolation-${harness.id}`}
                    >
                      {harness.isolationLayout}
                    </code>
                  </td>
                  <td>
                    <span className={styles.resolutionText}>
                      {harness.resolutionOrder.join(" → ")}
                    </span>
                  </td>
                  <td>
                    <code className={styles.baselineCode}>{harness.baseline}</code>
                  </td>
                  <td className={styles.signInCell}>{harness.vendorSignIn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
