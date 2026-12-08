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
    <section className="band band-sheet" data-testid="infographic-showcase">
      <div className="container">
        <div className={styles.bandHeadRow}>
          <div>
            <p className="section-kicker">{infographics.eyebrow}</p>
            <h2 className="section-heading">{infographics.heading}</h2>
            <p className="section-body">{infographics.body}</p>
          </div>
          <button
            type="button"
            className="btn btn-outline"
            data-testid="infographic-expand-btn"
            onClick={() => setLightboxOpen(true)}
          >
            <Maximize2 size={15} aria-hidden="true" />
            <span>{infographics.openFullRes}</span>
          </button>
        </div>

        {/* Clean horizontal architectural plate index */}
        <div
          className={styles.plateTabs}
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
                className={styles.plateTab}
                data-testid={`infographic-tab-${id}`}
                onClick={() => setSelectedId(id)}
              >
                {itemMeta.title}
              </button>
            );
          })}
        </div>

        {/* Light-ground technical blueprints sitting naturally on crisp studio paper */}
        <figure className={styles.plateStage} data-testid="infographic-stage">
          <div className={styles.plateFrame}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={asset.path}
              alt={meta.alt}
              width={asset.width}
              height={asset.height}
              className={styles.plateImg}
              data-testid="infographic-active-image"
            />
          </div>
          <figcaption className={styles.plateCaptionRow}>
            <h3 className={styles.plateActiveTitle}>{meta.title}</h3>
            <p className={styles.plateActiveCap}>{meta.caption}</p>
          </figcaption>
        </figure>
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
