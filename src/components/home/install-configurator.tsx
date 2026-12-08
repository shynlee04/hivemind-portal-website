"use client";

import { useState } from "react";
import { CopyButton } from "@/components/copy-button";
import {
  buildInstallPlan,
  type InstallScope,
  type PluginChoice,
} from "@/modules/ecosystem";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./home.module.css";

const PLUGIN_CHOICES: ReadonlyArray<PluginChoice> = [
  "steward",
  "substrate",
  "both",
];
const SCOPES: ReadonlyArray<InstallScope> = ["global", "project"];

export function InstallConfigurator({
  install,
  common,
}: {
  readonly install: PortalDictionary["home"]["install"];
  readonly common: PortalDictionary["common"];
}) {
  const [plugin, setPlugin] = useState<PluginChoice>("both");
  const [scope, setScope] = useState<InstallScope>("global");

  const steps = buildInstallPlan(plugin, scope);
  const allText = steps.map((step) => step.text).join("\n");

  return (
    <section
      id="install"
      className="section section-elevated"
      data-testid="install-configurator"
    >
      <div className={`container ${styles.installGrid}`}>
        <div className={styles.installCopy}>
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {install.eyebrow}
          </p>
          <h2 className={styles.installHeading}>
            <span>{install.line1}</span>{" "}
            <span className={styles.installHeadingAccent}>{install.line2}</span>
          </h2>
          <p className="section-body">{install.body}</p>
        </div>

        <div className={styles.installCard} data-testid="install-builder-panel">
          <div className={styles.installCardHead}>
            <h3 className={styles.installCardTitle}>{install.dialogTitle}</h3>
            <CopyButton
              text={allText}
              label={common.copyAll}
              copiedLabel={common.copied}
              ariaLabel={common.copyAll}
              className="btn btn-secondary"
              testId="install-copy-all"
            />
          </div>

          <div className={styles.controlGroup}>
            <span className={styles.controlLabel}>{install.pluginLabel}</span>
            <div
              className={styles.segmentRow}
              role="group"
              aria-label={install.pluginLabel}
            >
              {PLUGIN_CHOICES.map((choice) => (
                <button
                  key={choice}
                  type="button"
                  className={styles.segmentBtn}
                  aria-pressed={plugin === choice}
                  data-selected={plugin === choice ? "true" : "false"}
                  data-testid={`install-plugin-${choice}`}
                  onClick={() => setPlugin(choice)}
                >
                  {install.plugins[choice]}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.controlGroup}>
            <span className={styles.controlLabel}>{install.scopeLabel}</span>
            <div
              className={styles.segmentRow}
              role="group"
              aria-label={install.scopeLabel}
            >
              {SCOPES.map((option) => (
                <button
                  key={option}
                  type="button"
                  className={styles.segmentBtn}
                  aria-pressed={scope === option}
                  data-selected={scope === option ? "true" : "false"}
                  data-testid={`install-scope-${option}`}
                  onClick={() => setScope(option)}
                >
                  {install.scopes[option]}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.controlGroup}>
            <span className={styles.controlLabel}>{install.stepsLabel}</span>
            <ol className={styles.installSteps} data-testid="install-steps-list">
              {steps.map((step, index) => (
                <li
                  key={`${step.kind}-${step.text}`}
                  className={styles.installStep}
                >
                  <div className={styles.installStepTop}>
                    <span className={styles.installStepNum}>
                      {String(index + 1).padStart(2, "0")} · {step.kind}
                    </span>
                    <CopyButton
                      text={step.text}
                      label={common.copy}
                      copiedLabel={common.copied}
                      ariaLabel={`${common.copyAria}: ${step.text}`}
                      className={styles.stepCopyBtn}
                    />
                  </div>
                  <pre className={styles.installPre}>
                    <code>{step.text}</code>
                  </pre>
                  <p className={styles.installNote}>{install.notes[step.note]}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
