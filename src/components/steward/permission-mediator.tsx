"use client";

import { Lock, ShieldCheck } from "lucide-react";
import { useState } from "react";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./steward.module.css";

export function PermissionMediator({
  security,
}: {
  readonly security: PortalDictionary["steward"]["security"];
}) {
  const [selectedRuleIndex, setSelectedRuleIndex] = useState(0);
  const [selectedAnchor, setSelectedAnchor] = useState(
    () => security.anchorsSample[0] ?? ".env / .env.*",
  );

  const activeRule = security.rules[selectedRuleIndex] ?? security.rules[0]!;

  return (
    <section className="band band-sheet" data-testid="foreign-permission-mediator">
      <div className="container">
        <p className="section-kicker">{security.eyebrow}</p>
        <h2 className="section-heading">{security.heading}</h2>
        <p className="section-body">{security.body}</p>

        <div className={styles.mediatorGrid}>
          <div className={styles.anchorSheet}>
            <div className={styles.anchorHead}>
              <Lock size={16} aria-hidden="true" className={styles.lockIcon} />
              <span className={styles.anchorCount}>{security.anchorsCountLabel}</span>
            </div>

            <div className={styles.securityMetaRow}>
              <code className={styles.homeTailsTag}>{security.homeTailsLabel}</code>
              <span
                className={styles.holVerifiedPill}
                data-testid="security-hol-badge"
              >
                <ShieldCheck size={14} aria-hidden="true" />
                <span>{security.holBadge}</span>
              </span>
            </div>

            <div
              className={styles.anchorList}
              role="group"
              aria-label={security.anchorsCountLabel}
            >
              {security.anchorsSample.map((anchor) => {
                const active = anchor === selectedAnchor;
                return (
                  <button
                    key={anchor}
                    type="button"
                    className={styles.anchorBtn}
                    data-active={active ? "true" : "false"}
                    aria-pressed={active}
                    data-testid={`anchor-chip-${anchor}`}
                    onClick={() => setSelectedAnchor(anchor)}
                  >
                    <code>{anchor}</code>
                  </button>
                );
              })}
            </div>

            <div className={styles.anchorReadout} data-testid="anchor-probe-readout">
              <div className={styles.probeLine}>
                <span className={styles.probeDir}>{security.probe.inLabel}</span>
                <code>session/request_permission({selectedAnchor})</code>
              </div>
              <div className={styles.probeDecision}>
                <span className={styles.probeAllow}>{security.probe.ruleLabel}</span>
                <span>{security.probe.decision}</span>
              </div>
            </div>
          </div>

          <div className={styles.rulesSheet}>
            <div className={styles.ruleTabs} role="tablist" aria-label={security.heading}>
              {security.rules.map((rule, index) => {
                const active = index === selectedRuleIndex;
                return (
                  <button
                    key={rule.title}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    data-active={active ? "true" : "false"}
                    className={styles.ruleTab}
                    data-testid={`security-rule-tab-${index}`}
                    onClick={() => setSelectedRuleIndex(index)}
                  >
                    <span className={styles.ruleTabTitle}>{rule.title}</span>
                    <code className={styles.ruleTabStatus}>{rule.status}</code>
                  </button>
                );
              })}
            </div>

            <div className={styles.ruleDetail} data-testid="security-rule-detail">
              <div className={styles.ruleDetailHead}>
                <h3>{activeRule.title}</h3>
                <code className={styles.ruleDetailTag}>{activeRule.status}</code>
              </div>
              <p>{activeRule.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
