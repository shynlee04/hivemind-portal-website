"use client";

import { AtSign, GitBranch, X } from "lucide-react";
import { useMemo, useState } from "react";
import type { Locale, PortalDictionary } from "@/modules/locale-dictionary";
import {
  formatComposerMention,
  getSessionTrajectory,
  type ComposerMentionChip,
} from "@/modules/trace-explorer";
import styles from "./substrate.module.css";

interface AttachedMention extends ComposerMentionChip {
  readonly itemId: string;
}

export function TraceExplorer({
  trajectoryDict,
  locale,
}: {
  readonly trajectoryDict: PortalDictionary["substrate"]["trajectory"];
  readonly locale: Locale;
}) {
  const pkg = useMemo(() => getSessionTrajectory(locale), [locale]);
  const [activeTab, setActiveTab] = useState<"trajectory" | "map">("trajectory");
  const [selectedNodeId, setSelectedNodeId] = useState(
    () => pkg.mapNodes[0]?.id ?? "node-root",
  );
  const [mentions, setMentions] = useState<ReadonlyArray<AttachedMention>>([]);

  const attachMention = (itemId: string) => {
    const result = formatComposerMention(itemId, locale);
    if (!result.found) return;
    setMentions((prev) => {
      if (prev.some((item) => item.itemId === itemId)) return prev;
      return [...prev, { itemId, chipLabel: result.chipLabel, meta: result.meta, text: result.text }];
    });
  };

  const removeMention = (itemId: string) => {
    setMentions((prev) => prev.filter((item) => item.itemId !== itemId));
  };

  const selectedMapNode =
    pkg.mapNodes.find((node) => node.id === selectedNodeId) ?? pkg.mapNodes[0];

  return (
    <section
      id="trace"
      className="section section-elevated"
      data-testid="substrate-trace-explorer"
    >
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow-dot eyebrow-dot--substrate" aria-hidden="true" />
          {trajectoryDict.eyebrow}
        </p>
        <h2 className="section-heading">{trajectoryDict.heading}</h2>
        <p className="section-body">{trajectoryDict.body}</p>

        <div className={styles.traceLayout}>
          <div className={styles.traceWindow}>
            <div className={styles.traceHeader}>
              <div className={styles.traceIdentity}>
                <GitBranch size={15} aria-hidden="true" className={styles.iconSubstrate} />
                <code>{pkg.repo}</code>
                <span className="mono-chip mono-chip--substrate">{pkg.branchSha}</span>
                <span className="mono-chip mono-chip--verified">{pkg.daemonStatus}</span>
              </div>
              <span className="mono-chip">{pkg.statusBadge}</span>
            </div>

            <div
              className={styles.traceTabs}
              role="tablist"
              aria-label={trajectoryDict.heading}
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "trajectory"}
                data-active={activeTab === "trajectory" ? "true" : "false"}
                className={styles.traceTabBtn}
                data-testid="trace-tab-trajectory"
                onClick={() => setActiveTab("trajectory")}
              >
                {trajectoryDict.tabs.trajectory}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "map"}
                data-active={activeTab === "map" ? "true" : "false"}
                className={styles.traceTabBtn}
                data-testid="trace-tab-map"
                onClick={() => setActiveTab("map")}
              >
                {trajectoryDict.tabs.map}
              </button>
            </div>

            {activeTab === "trajectory" ? (
              <div className={styles.trajectoryBody} data-testid="trace-trajectory-panel">
                <div className={styles.turnList}>
                  {pkg.turns.map((turn) => (
                    <article key={turn.id} className={styles.turnCard}>
                      <div className={styles.turnTop}>
                        <div className={styles.turnMeta}>
                          <span className="mono-chip mono-chip--substrate">
                            #{turn.turnIndex} · {turn.harness}
                          </span>
                          <code>{turn.model}</code>
                        </div>
                        <button
                          type="button"
                          className={styles.mentionBtn}
                          data-testid={`mention-btn-${turn.id}`}
                          onClick={() => attachMention(turn.id)}
                        >
                          <AtSign size={13} aria-hidden="true" />
                          <span>{trajectoryDict.mentionButton}</span>
                        </button>
                      </div>

                      <p className={styles.turnPrompt}>{turn.promptSummary}</p>

                      <div className={styles.dispatchList}>
                        {turn.dispatches.map((disp) => (
                          <div key={disp.id} className={styles.dispatchRow}>
                            <code>{disp.agent}</code>
                            <span className="mono-chip">{disp.harness}</span>
                            <span className={styles.dispatchSummary}>{disp.summary}</span>
                          </div>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>

                <div className={styles.relatedBox}>
                  <h3 className={styles.relatedTitle}>{trajectoryDict.relatedHeading}</h3>
                  <div className={styles.relatedList}>
                    {pkg.relatedActivity.map((act) => (
                      <div key={act.id} className={styles.relatedRow}>
                        <div className={styles.relatedInfo}>
                          <span className="mono-chip">{act.harness}</span>
                          <span className={styles.relatedName}>{act.title}</span>
                          <span className={styles.relatedMeta}>
                            {act.relation} · {act.age}
                          </span>
                        </div>
                        <button
                          type="button"
                          className={styles.mentionBtn}
                          data-testid={`mention-btn-${act.id}`}
                          onClick={() => attachMention(act.id)}
                        >
                          <AtSign size={13} aria-hidden="true" />
                          <span>{trajectoryDict.mentionButton}</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className={styles.mapPanel} data-testid="trace-map-panel">
                <div className={styles.mapColumns}>
                  {pkg.mapNodes.map((node) => {
                    const selected = node.id === selectedNodeId;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        className={styles.mapNodeCard}
                        data-selected={selected ? "true" : "false"}
                        data-testid={`map-node-${node.id}`}
                        onClick={() => setSelectedNodeId(node.id)}
                      >
                        <div className={styles.mapNodeTop}>
                          <span className="mono-chip mono-chip--substrate">
                            {node.harness}
                          </span>
                          <span className="mono-chip">{node.status}</span>
                        </div>
                        <strong>{node.title}</strong>
                        <code>{node.branchSha}</code>
                      </button>
                    );
                  })}
                </div>
                {selectedMapNode ? (
                  <div className={styles.mapInspector} data-testid="map-node-inspector">
                    <code>{selectedMapNode.id}</code> ·{" "}
                    <span>{selectedMapNode.title}</span> ·{" "}
                    <span className="mono-chip mono-chip--verified">
                      {selectedMapNode.branchSha}
                    </span>
                  </div>
                ) : null}
              </div>
            )}
          </div>

          <aside
            className={styles.composerPanel}
            data-testid="trace-composer-panel"
          >
            <h3 className={styles.composerTitle}>{trajectoryDict.composerTitle}</h3>
            {mentions.length === 0 ? (
              <p className={styles.composerEmpty} data-testid="composer-empty-state">
                {trajectoryDict.composerEmpty}
              </p>
            ) : (
              <div className={styles.composerChips} data-testid="composer-chips-list">
                {mentions.map((chip) => (
                  <div
                    key={chip.itemId}
                    className={styles.composerChip}
                    data-testid={`composer-chip-${chip.itemId}`}
                  >
                    <div className={styles.composerChipHead}>
                      <strong>{chip.chipLabel}</strong>
                      <button
                        type="button"
                        className={styles.chipRemoveBtn}
                        aria-label={`Remove ${chip.chipLabel}`}
                        onClick={() => removeMention(chip.itemId)}
                      >
                        <X size={13} aria-hidden="true" />
                      </button>
                    </div>
                    <span className={styles.composerChipMeta}>{chip.meta}</span>
                    <pre className={styles.composerChipText}>
                      <code>{chip.text}</code>
                    </pre>
                  </div>
                ))}
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
