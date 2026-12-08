"use client";

import { Maximize2 } from "lucide-react";
import { useState } from "react";
import { MediaLightbox } from "@/components/media-lightbox";
import type { PortalDictionary, SubstrateShotId } from "@/modules/locale-dictionary";
import { getSubstrateShotById } from "@/modules/media-catalog";
import styles from "./substrate.module.css";

export function ScreenshotGallery({
  gallery,
  common,
}: {
  readonly gallery: PortalDictionary["substrate"]["gallery"];
  readonly common: PortalDictionary["common"];
}) {
  const [lightboxShotId, setLightboxShotId] = useState<SubstrateShotId | null>(null);

  const activeAsset = lightboxShotId ? getSubstrateShotById(lightboxShotId) : null;
  const activeMeta = lightboxShotId ? common.substrateShots[lightboxShotId] : null;

  return (
    <section className="section" data-testid="substrate-screenshot-gallery">
      <div className="container">
        <p className="eyebrow">
          <span className="eyebrow-dot eyebrow-dot--substrate" aria-hidden="true" />
          {gallery.eyebrow}
        </p>
        <h2 className="section-heading">{gallery.heading}</h2>
        <p className="section-body">{gallery.body}</p>

        <div className={styles.galleryGrid}>
          {gallery.items.map((shotId) => {
            const asset = getSubstrateShotById(shotId);
            const meta = common.substrateShots[shotId];
            return (
              <figure
                key={shotId}
                className={styles.galleryCard}
                data-testid={`gallery-card-${shotId}`}
              >
                <button
                  type="button"
                  className={styles.galleryImgBtn}
                  aria-label={`${common.expandImage}: ${meta.title}`}
                  onClick={() => setLightboxShotId(shotId)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset.path}
                    alt={meta.alt}
                    width={asset.width}
                    height={asset.height}
                    className={styles.galleryImg}
                  />
                  <span className={styles.galleryExpandBadge}>
                    <Maximize2 size={13} aria-hidden="true" />
                  </span>
                </button>
                <figcaption className={styles.galleryCap}>
                  <h3 className={styles.galleryTitle}>{meta.title}</h3>
                  <p className={styles.galleryDesc}>{meta.caption}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      <MediaLightbox
        open={Boolean(activeAsset && activeMeta)}
        src={activeAsset?.path ?? ""}
        alt={activeMeta?.alt ?? ""}
        title={activeMeta?.title ?? ""}
        caption={activeMeta?.caption ?? ""}
        closeLabel={common.closeModal}
        onClose={() => setLightboxShotId(null)}
      />
    </section>
  );
}
