"use client";

import { ExternalLink, Layers, Play, Terminal } from "lucide-react";
import { useState } from "react";
import { getHarnessById, LINKS, type HarnessId } from "@/modules/ecosystem";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./home.module.css";

export function OrchestrationExplorer({
  orchestration,
}: {
  readonly orchestration: PortalDictionary["home"]["orchestration"];
}) {
  const [mode, setMode] = useState<"harnesses" | "team">("harnesses");
  const [activeHarnessId, setActiveHarnessId] = useState<HarnessId>(
    () => orchestration.harnesses[0]?.id ?? "devin",
  );

  const activeHarnessCopy =
    orchestration.harnesses.find((item) => item.id === activeHarnessId) ??
    orchestration.harnesses[0]!;
  const activeHarnessSpec = getHarnessById(activeHarnessCopy.id);

  return (
    <section className="section" data-testid="orchestration-explorer">
      <div className="container">
        <div className={styles.sectionHeaderRow}>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot" aria-hidden="true" />
              {orchestration.eyebrow}
            </p>
            <h2 className="section-heading">{orchestration.heading}</h2>
            <p className="section-body">{orchestration.body}</p>
          </div>

          <div
            className={styles.modeSwitch}
            role="tablist"
            aria-label={orchestration.eyebrow}
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === "harnesses"}
              data-active={mode === "harnesses" ? "true" : "false"}
              className={styles.modeTab}
              data-testid="orchestration-tab-harnesses"
              onClick={() => setMode("harnesses")}
            >
              <Terminal size={15} aria-hidden="true" />
              <span>{orchestration.harnessesTabLabel}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === "team"}
              data-active={mode === "team" ? "true" : "false"}
              className={styles.modeTab}
              data-testid="orchestration-tab-team"
              onClick={() => setMode("team")}
            >
              <Layers size={15} aria-hidden="true" />
              <span>{orchestration.teamModeTabLabel}</span>
            </button>
          </div>
        </div>

        {mode === "harnesses" ? (
          <div className={styles.explorerPanel} data-testid="harnesses-panel">
            <div className={styles.harnessList} role="tablist" aria-label={orchestration.harnessesTabLabel}>
              {orchestration.harnesses.map((item) => {
                const spec = getHarnessById(item.id);
                const selected = item.id === activeHarnessSpec.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    data-active={selected ? "true" : "false"}
                    className={styles.harnessTab}
                    data-testid={`harness-tab-${item.id}`}
                    onClick={() => setActiveHarnessId(item.id)}
                  >
                    <span className={styles.harnessTabName}>{spec.name}</span>
                    <code className={styles.harnessTabId}>{spec.providerId}</code>
                  </button>
                );
              })}
            </div>

            <div className={styles.harnessDetail} data-testid="harness-detail-card">
              <div className={styles.harnessDetailTop}>
                <div>
                  <h3 className={styles.harnessDetailTitle}>{activeHarnessSpec.name}</h3>
                  <p className={styles.harnessDetailSummary}>{activeHarnessCopy.summary}</p>
                </div>
                <span className="mono-chip mono-chip--steward">
                  {activeHarnessSpec.baseline}
                </span>
              </div>

              <div className={styles.harnessMetaGrid}>
                <div className={styles.metaCell}>
                  <span className={styles.metaLabel}>providerId</span>
                  <code>{activeHarnessSpec.providerId}</code>
                </div>
                <div className={styles.metaCell}>
                  <span className={styles.metaLabel}>subagent</span>
                  <code>{activeHarnessSpec.delegateAgent}</code>
                </div>
                <div className={styles.metaCell}>
                  <span className={styles.metaLabel}>sampleRef</span>
                  <code>{activeHarnessSpec.sampleRef}</code>
                </div>
              </div>

              <ul className={styles.highlightList}>
                {activeHarnessCopy.highlights.map((highlight) => (
                  <li key={highlight} className={styles.highlightItem}>
                    <span className={styles.highlightBullet} aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className={styles.teamPanel} data-testid="team-mode-panel">
            <div className={styles.teamHeader}>
              <div>
                <span className="mono-chip mono-chip--verified">
                  {orchestration.teamMode.badge}
                </span>
                <h3 className={styles.teamTitle}>{orchestration.teamMode.title}</h3>
                <p className={styles.teamSummary}>{orchestration.teamMode.summary}</p>
              </div>
              <a
                href={LINKS.video}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Play size={15} aria-hidden="true" />
                <span>{orchestration.teamMode.videoLabel}</span>
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </div>

            <ol className={styles.teamFlow}>
              {orchestration.teamMode.flow.map((step) => (
                <li key={step.step} className={styles.teamStep}>
                  <span className={styles.teamStepTag}>{step.step}</span>
                  <h4 className={styles.teamStepActor}>{step.actor}</h4>
                  <code className={styles.teamStepModel}>{step.model}</code>
                  <p className={styles.teamStepOutput}>{step.output}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
