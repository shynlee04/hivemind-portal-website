"use client";

import { Maximize2 } from "lucide-react";
import { useState } from "react";
import { MediaLightbox } from "@/components/media-lightbox";
import type { InfographicId, PortalDictionary } from "@/modules/locale-dictionary";
import { getInfographicById } from "@/modules/media-catalog";
import styles from "./home.module.css";

export function InfographicShowcase({
  infographics,
  common,
}: {
  readonly infographics: PortalDictionary["home"]["infographics"];
  readonly common: PortalDictionary["common"];
}) {
  const [selectedId, setSelectedId] = useState<InfographicId>(
    () => infographics.items[0] ?? "overview",
  );
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const asset = getInfographicById(selectedId);
  const meta = common.infographics[selectedId];

  return (
    <section className="section section-elevated" data-testid="infographic-showcase">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow-dot" aria-hidden="true" />
          {infographics.eyebrow}
        </p>
        <h2 className="section-heading">{infographics.heading}</h2>
        <p className="section-body">{infographics.body}</p>

        <div className={styles.infographicLayout}>
          <div
            className={styles.infographicTabs}
            role="tablist"
            aria-label={infographics.heading}
          >
            {infographics.items.map((id) => {
              const itemMeta = common.infographics[id];
              const active = id === selectedId;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  data-active={active ? "true" : "false"}
                  className={styles.infographicTab}
                  data-testid={`infographic-tab-${id}`}
                  onClick={() => setSelectedId(id)}
                >
                  <span className={styles.infographicTabTitle}>{itemMeta.title}</span>
                  <span className={styles.infographicTabCap}>{itemMeta.caption}</span>
                </button>
              );
            })}
          </div>

          <figure className={styles.infographicStage} data-testid="infographic-stage">
            <div className={styles.infographicFrame}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset.path}
                alt={meta.alt}
                width={asset.width}
                height={asset.height}
                className={styles.infographicImg}
                data-testid="infographic-active-image"
              />
            </div>
            <figcaption className={styles.infographicCaptionBar}>
              <div>
                <h3 className={styles.infographicActiveTitle}>{meta.title}</h3>
                <p className={styles.infographicActiveCap}>{meta.caption}</p>
              </div>
              <button
                type="button"
                className="btn btn-secondary"
                data-testid="infographic-expand-btn"
                onClick={() => setLightboxOpen(true)}
              >
                <Maximize2 size={15} aria-hidden="true" />
                <span>{infographics.openFullRes}</span>
              </button>
            </figcaption>
          </figure>
        </div>
      </div>

      <MediaLightbox
        open={lightboxOpen}
        src={asset.path}
        alt={meta.alt}
        title={meta.title}
        caption={meta.caption}
        closeLabel={common.closeModal}
        onClose={() => setLightboxOpen(false)}
      />
    </section>
  );
}
