"use client";

import { useMemo, useState } from "react";
import {
  commandExamples,
  commandPrefill,
  interpretCommand,
  listPluginCommands,
} from "@/modules/command-console";
import type { Locale, PortalDictionary } from "@/modules/locale-dictionary";
import styles from "./steward.module.css";

const PRESET_ORDER = [
  "npx hmoc-steward-acp --check",
  "npx hmoc-steward-acp --diagnostics --json",
  "npx hmoc-steward-acp --project .",
  "/acp-harnesses",
  "/connect",
  "/compact",
  "harnesses.cursor",
  "subagent antigravity-delegate",
] as const;

export function CommandConsole({
  dict,
  locale,
}: {
  readonly dict: PortalDictionary;
  readonly locale: Locale;
}) {
  const section = dict.steward.console;
  const [input, setInput] = useState(() => commandPrefill(locale));
  const [submitted, setSubmitted] = useState(() => commandPrefill(locale));

  const answer = useMemo(
    () => interpretCommand(submitted, locale),
    [submitted, locale],
  );
  const examples = useMemo(() => commandExamples(locale), [locale]);
  const commandCatalog = useMemo(() => listPluginCommands(locale), [locale]);
  const presets = useMemo(() => {
    const catalogKeys = new Set(commandCatalog.map((cmd) => cmd.key));
    const ordered: Array<string> = [];
    for (const key of PRESET_ORDER) {
      if (catalogKeys.has(key) || examples.includes(key)) {
        ordered.push(key);
      }
    }
    for (const example of examples) {
      if (!ordered.includes(example)) {
        ordered.push(example);
      }
    }
    return ordered;
  }, [commandCatalog, examples]);
  const activeCommand = submitted.trim();

  const runCommandText = (next: string) => {
    setInput(next);
    setSubmitted(next);
  };

  return (
    <section className="band band-instrument" data-testid="command-console">
      <div className="container">
        <p className="section-kicker">{section.eyebrow}</p>
        <h2 className="section-heading">{section.heading}</h2>
        <p className="section-body">{section.body}</p>

        <div className={styles.consoleGrid}>
          <div className={styles.consoleLeft}>
            <form
              className={styles.consoleForm}
              onSubmit={(event) => {
                event.preventDefault();
                setSubmitted(input);
              }}
            >
              <label htmlFor="console-input" className={styles.inputLabel}>
                {section.inputLabel}
              </label>
              <div className={styles.inputRow}>
                <input
                  id="console-input"
                  className={styles.consoleInput}
                  value={input}
                  onChange={(event) => {
                    setInput(event.target.value);
                    setSubmitted(event.target.value);
                  }}
                  spellCheck={false}
                  autoComplete="off"
                  data-testid="command-console-input"
                />
                <button
                  type="submit"
                  className="btn btn-paper"
                  data-testid="command-console-run"
                >
                  {section.runButton}
                </button>
              </div>
            </form>

            <div className={styles.examplesBox}>
              <span className={styles.examplesLabel}>{section.examplesLabel}</span>
              <div className={styles.exampleRow}>
                {presets.map((example) => {
                  const active = activeCommand === example;
                  return (
                    <button
                      key={example}
                      type="button"
                      className={styles.exampleBtn}
                      data-active={active ? "true" : "false"}
                      aria-pressed={active}
                      data-testid={`command-example-${example}`}
                      onClick={() => runCommandText(example)}
                    >
                      <code>{example}</code>
                    </button>
                  );
                })}
                <button
                  type="button"
                  className={styles.exampleBtn}
                  data-active={activeCommand === "/devin" ? "true" : "false"}
                  aria-pressed={activeCommand === "/devin"}
                  data-testid="command-example-retired"
                  onClick={() => runCommandText("/devin")}
                >
                  <code>/devin (0.6.x)</code>
                </button>
              </div>
              <p className={styles.migrationHint}>{section.migrationHint}</p>
            </div>

            <div className={styles.commandCatalog}>
              {commandCatalog.map((cmd) => (
                <button
                  key={cmd.key}
                  type="button"
                  className={styles.catalogRow}
                  onClick={() => runCommandText(cmd.key)}
                >
                  <span className={styles.catalogGroup}>{cmd.groupLabel}</span>
                  <code className={styles.catalogKey}>{cmd.key}</code>
                  <span className={styles.catalogWhat}>{cmd.what}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            className={styles.consoleOutput}
            data-testid="command-console-output"
            data-kind={answer.kind}
          >
            <div className={styles.outputHeader}>
              <code className={styles.outputTitle}>{answer.title}</code>
              <span className={styles.outputKind}>{answer.kind}</span>
            </div>

            <div className={styles.tuiBlock}>
              {answer.lines.map((line, index) => (
                <div
                  key={`${line.label}-${index}`}
                  className={styles.tuiLine}
                  data-tone={line.tone}
                >
                  <span className={styles.tuiLabel}>{line.label}</span>
                  <span className={styles.tuiText}>{line.text}</span>
                </div>
              ))}
            </div>

            <p className={styles.outputSummary}>{answer.summary}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
