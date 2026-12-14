"use client";

import Link from "next/link";
import { useState } from "react";
import type { Locale, PortalDictionary } from "@/modules/locale-dictionary";
import { getSubstrateShotById } from "@/modules/media-catalog";
import styles from "./home-media-compliance.module.css";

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
    <section className="band band-instrument" data-testid="substrate-preview">
      <div className="container">
        <div className="band-head-row">
          <div>
            <p className="section-kicker">{substratePreview.eyebrow}</p>
            <h2 className="section-heading">{substratePreview.heading}</h2>
            <p className="section-body">{substratePreview.body}</p>
          </div>
          <Link
            href={`/${locale}/substrate`}
            className="btn btn-paper"
            data-testid="substrate-deep-dive-link"
          >
            {substratePreview.exploreLink}
          </Link>
        </div>

        <div
          className={styles.theaterTabs}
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
                className={styles.theaterTabBtn}
                data-testid={`substrate-preview-tab-${tab.id}`}
                onClick={() => setActiveTabId(tab.id)}
              >
                {tab.tab}
              </button>
            );
          })}
        </div>

        <div className={styles.theaterCanvas}>
          <div className={styles.theaterShotFrame}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={shotAsset.path}
              alt={shotMeta.alt}
              width={shotAsset.width}
              height={shotAsset.height}
              className={styles.theaterShotImg}
              data-testid="substrate-preview-image"
            />
          </div>

          <div className={styles.theaterCaptionRow}>
            <div>
              <h3 className={styles.theaterTitle}>{activeTab.title}</h3>
              <p className={styles.theaterBody}>{activeTab.body}</p>
            </div>
            <p className={styles.theaterDisclosure}>{substratePreview.disclosure}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
