"use client";

import { ArrowRight, Info } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import type { Locale, PortalDictionary } from "@/modules/locale-dictionary";
import { getSubstrateShotById } from "@/modules/media-catalog";
import styles from "./home.module.css";

export function SubstratePreview({
  substratePreview,
  common,
  locale,
}: {
  readonly substratePreview: PortalDictionary["home"]["substratePreview"];
  readonly common: PortalDictionary["common"];
  readonly locale: Locale;
}) {
  const [activeTabId, setActiveTabId] = useState(
    () => substratePreview.tabs[0]?.id ?? "trajectory",
  );

  const activeTab =
    substratePreview.tabs.find((tab) => tab.id === activeTabId) ??
    substratePreview.tabs[0]!;
  const shotAsset = getSubstrateShotById(activeTab.shotId);
  const shotMeta = common.substrateShots[activeTab.shotId];

  return (
    <section className="section" data-testid="substrate-preview">
      <div className="container">
        <div className={styles.sectionHeaderRow}>
          <div>
            <p className="eyebrow">
              <span className="eyebrow-dot eyebrow-dot--substrate" aria-hidden="true" />
              {substratePreview.eyebrow}
            </p>
            <h2 className="section-heading">{substratePreview.heading}</h2>
            <p className="section-body">{substratePreview.body}</p>
          </div>
          <Link
            href={`/${locale}/substrate`}
            className="btn btn-substrate"
            data-testid="substrate-deep-dive-link"
          >
            <span>{substratePreview.exploreLink}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <p className={styles.disclosureNote}>
          <Info size={16} aria-hidden="true" className={styles.disclosureIcon} />
          <span>{substratePreview.disclosure}</span>
        </p>

        <div
          className={styles.substrateTabBar}
          role="tablist"
          aria-label={substratePreview.heading}
        >
          {substratePreview.tabs.map((tab) => {
            const active = tab.id === activeTab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-active={active ? "true" : "false"}
                className={styles.substrateTabBtn}
                data-testid={`substrate-preview-tab-${tab.id}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.tab}
              </button>
            );
          })}
        </div>

        <div className={styles.substrateStage}>
          <div className={styles.substrateStageCopy}>
            <span className="mono-chip mono-chip--substrate">{activeTab.tab}</span>
            <h3 className={styles.substrateStageTitle}>{activeTab.title}</h3>
            <p className={styles.substrateStageBody}>{activeTab.body}</p>
            <p className={styles.substrateShotCaption}>{shotMeta.caption}</p>
          </div>

          <div className={styles.substrateShotWrap}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={shotAsset.path}
              alt={shotMeta.alt}
              width={shotAsset.width}
              height={shotAsset.height}
              className={styles.substrateShotImg}
              data-testid="substrate-preview-image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
