"use client";

import { useState } from "react";
import type { Locale, PortalDictionary } from "@/modules/locale-dictionary";
import { getSessionTrajectory, type McpToolId } from "@/modules/trace-explorer";
import styles from "./substrate.module.css";

export function McpExplorer({
  mcp,
  locale,
}: {
  readonly mcp: PortalDictionary["substrate"]["mcp"];
  readonly locale: Locale;
}) {
  const samples = getSessionTrajectory(locale).mcpSamples;
  const [selectedTool, setSelectedTool] = useState<McpToolId>(
    () => samples[0]?.tool ?? "hivemind_orient",
  );

  const activeSample =
    samples.find((item) => item.tool === selectedTool) ?? samples[0]!;

  return (
    <section className="section" data-testid="substrate-mcp-explorer">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow-dot eyebrow-dot--substrate" aria-hidden="true" />
          {mcp.eyebrow}
        </p>
        <h2 className="section-heading">{mcp.heading}</h2>
        <p className="section-body">{mcp.body}</p>

        <div className={styles.mcpLayout}>
          <div className={styles.mcpList} role="tablist" aria-label={mcp.heading}>
            {samples.map((sample) => {
              const active = sample.tool === activeSample.tool;
              return (
                <button
                  key={sample.tool}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-active={active ? "true" : "false"}
                  className={styles.mcpTab}
                  data-testid={`mcp-tool-tab-${sample.tool}`}
                  onClick={() => setSelectedTool(sample.tool)}
                >
                  <code>{sample.tool}</code>
                </button>
              );
            })}
          </div>

          <div className={styles.mcpDetail} data-testid="mcp-tool-detail">
            <div className={styles.mcpDetailTop}>
              <span className="mono-chip mono-chip--substrate">{mcp.toolLabel}</span>
              <code>{activeSample.tool}</code>
            </div>
            <p className={styles.mcpPurpose}>{activeSample.purpose}</p>

            <div className={styles.mcpBlock}>
              <span className={styles.mcpBlockLabel}>{mcp.callLabel}</span>
              <pre className={styles.mcpPre}>
                <code>{activeSample.call}</code>
              </pre>
            </div>

            <div className={styles.mcpBlock}>
              <span className={styles.mcpBlockLabel}>{mcp.responseLabel}</span>
              <pre className={styles.mcpPre}>
                <code>{activeSample.responseLines.join("\n")}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
