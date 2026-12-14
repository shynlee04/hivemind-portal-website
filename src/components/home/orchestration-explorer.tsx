"use client";

import { ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";
import { getHarnessById, LINKS, type HarnessId } from "@/modules/ecosystem";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./home-hero-orchestration.module.css";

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
    <section className="band band-sheet" data-testid="orchestration-explorer">
      <div className="container">
        <div className="band-head-row">
          <div>
            <p className="section-kicker">{orchestration.eyebrow}</p>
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
              {orchestration.harnessesTabLabel}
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
              {orchestration.teamModeTabLabel}
            </button>
          </div>
        </div>

        {mode === "harnesses" ? (
          <div className={styles.workbenchGrid} data-testid="harnesses-panel">
            <div
              className={styles.harnessRail}
              role="tablist"
              aria-label={orchestration.harnessesTabLabel}
            >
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
                    className={styles.harnessRailBtn}
                    data-testid={`harness-tab-${item.id}`}
                    onClick={() => setActiveHarnessId(item.id)}
                  >
                    <span className={styles.harnessRailName}>{spec.name}</span>
                    <code className={styles.harnessRailId}>{spec.providerId}</code>
                  </button>
                );
              })}
            </div>

            <div className={styles.harnessSpecPane} data-testid="harness-detail-card">
              <div className={styles.harnessSpecTop}>
                <div>
                  <h3 className={styles.harnessSpecTitle}>{activeHarnessSpec.name}</h3>
                  <p className={styles.harnessSpecSummary}>{activeHarnessCopy.summary}</p>
                </div>
                <code className={styles.baselineTag}>{activeHarnessSpec.baseline}</code>
              </div>

              <dl className={styles.specKeyRow}>
                <div className={styles.specKeyCell}>
                  <dt>{orchestration.specLabels.providerId}</dt>
                  <dd>
                    <code>{activeHarnessSpec.providerId}</code>
                  </dd>
                </div>
                <div className={styles.specKeyCell}>
                  <dt>{orchestration.specLabels.subagent}</dt>
                  <dd>
                    <code>{activeHarnessSpec.delegateAgent}</code>
                  </dd>
                </div>
                <div className={styles.specKeyCell}>
                  <dt>{orchestration.specLabels.sampleRef}</dt>
                  <dd>
                    <code>{activeHarnessSpec.sampleRef}</code>
                  </dd>
                </div>
                <div className={styles.specKeyCell}>
                  <dt>{orchestration.specLabels.isolation}</dt>
                  <dd>
                    <code className={styles.isolationBadge}>
                      {activeHarnessSpec.isolationLayout}
                    </code>
                  </dd>
                </div>
              </dl>

              <ul className={styles.specPoints}>
                {activeHarnessCopy.highlights.map((highlight) => (
                  <li key={highlight} className={styles.specPoint}>
                    <span className={styles.specDash} aria-hidden="true" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : (
          <div className={styles.teamStage} data-testid="team-mode-panel">
            <div className={styles.teamStageTop}>
              <div>
                <p className={styles.teamDate}>{orchestration.teamMode.badge}</p>
                <h3 className={styles.teamHeading}>{orchestration.teamMode.title}</h3>
                <p className={styles.teamLead}>{orchestration.teamMode.summary}</p>
              </div>
              <a
                href={LINKS.video}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ink"
              >
                <Play size={14} aria-hidden="true" />
                <span>{orchestration.teamMode.videoLabel}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            <ol className={styles.teamSequence}>
              {orchestration.teamMode.flow.map((step) => (
                <li key={step.step} className={styles.teamSeqItem}>
                  <span className={styles.teamSeqStep}>{step.step}</span>
                  <h4 className={styles.teamSeqActor}>{step.actor}</h4>
                  <code className={styles.teamSeqModel}>{step.model}</code>
                  <p className={styles.teamSeqOut}>{step.output}</p>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}
