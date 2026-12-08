"use client";

import { Lock, ShieldAlert } from "lucide-react";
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
    <section className="section" data-testid="foreign-permission-mediator">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow-dot eyebrow-dot--verified" aria-hidden="true" />
          {security.eyebrow}
        </p>
        <h2 className="section-heading">{security.heading}</h2>
        <p className="section-body">{security.body}</p>

        <div className={styles.mediatorGrid}>
          <div className={styles.anchorPanel}>
            <div className={styles.anchorHead}>
              <ShieldAlert size={18} aria-hidden="true" className={styles.anchorIcon} />
              <span className={styles.anchorCount}>{security.anchorsCountLabel}</span>
            </div>

            <div className={styles.anchorChips} role="group" aria-label={security.anchorsCountLabel}>
              {security.anchorsSample.map((anchor) => {
                const active = anchor === selectedAnchor;
                return (
                  <button
                    key={anchor}
                    type="button"
                    className={styles.anchorChip}
                    data-active={active ? "true" : "false"}
                    aria-pressed={active}
                    data-testid={`anchor-chip-${anchor}`}
                    onClick={() => setSelectedAnchor(anchor)}
                  >
                    <Lock size={12} aria-hidden="true" />
                    <code>{anchor}</code>
                  </button>
                );
              })}
            </div>

            <div className={styles.anchorProbe} data-testid="anchor-probe-readout">
              <code>session/request_permission({selectedAnchor})</code>
              <span className="mono-chip mono-chip--verified">
                Host PermissionTable · Deny overrides *:*
              </span>
            </div>
          </div>

          <div className={styles.rulesPanel}>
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
                    <span>{rule.title}</span>
                    <span className="mono-chip mono-chip--verified">{rule.status}</span>
                  </button>
                );
              })}
            </div>

            <div className={styles.ruleDetail} data-testid="security-rule-detail">
              <div className={styles.ruleDetailHead}>
                <h3>{activeRule.title}</h3>
                <span className="mono-chip mono-chip--verified">{activeRule.status}</span>
              </div>
              <p>{activeRule.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
