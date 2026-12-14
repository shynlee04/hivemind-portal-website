"use client";

import { Maximize2 } from "lucide-react";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { MediaLightbox } from "@/components/media-lightbox";
import type { PortalDictionary } from "@/modules/locale-dictionary";
import { getStewardShotById } from "@/modules/media-catalog";
import styles from "./steward-showcase.module.css";

export function StewardV080Showcase({
  showcase,
  common,
}: {
  readonly showcase: PortalDictionary["steward"]["showcase"];
  readonly common: PortalDictionary["common"];
}) {
  const id = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const expandButton = useRef<HTMLButtonElement>(null);
  const plate = getStewardShotById("v080-rpc-vault");
  const meta = common.stewardShots["v080-rpc-vault"];
  const activeTab = showcase.tabs[activeIndex];
  if (!activeTab) return null;

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = showcase.tabs.length;
    let next: number;
    switch (event.key) {
      case "ArrowLeft":
        next = (index + count - 1) % count;
        break;
      case "ArrowRight":
        next = (index + 1) % count;
        break;
      case "Home":
        next = 0;
        break;
      case "End":
        next = count - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActiveIndex(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }

  return (
    <section className="band band-sheet" data-testid="steward-v080-showcase">
      <div className={`container ${styles.showcase}`}>
        <header className={styles.intro}>
          <div>
            <p className="section-kicker">{showcase.eyebrow}</p>
            <h2 id={id} className="section-heading">{showcase.heading}</h2>
          </div>
          <p className="section-body">{showcase.body}</p>
        </header>

        <div className={styles.tabs} role="tablist" aria-labelledby={id}>
          {showcase.tabs.map((tab, index) => (
            <button
              key={tab.id}
              id={`${id}-tab-${index}`}
              type="button"
              role="tab"
              aria-controls={`${id}-panel`}
              tabIndex={index === activeIndex ? 0 : -1}
              aria-selected={index === activeIndex}
              data-active={index === activeIndex}
              data-testid={`steward-showcase-tab-${tab.id}`}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => navigateTabs(event, index)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className={styles.workbench}>
          <div
            id={`${id}-panel`}
            className={styles.panel}
            role="tabpanel"
            tabIndex={0}
            aria-labelledby={`${id}-tab-${activeIndex}`}
            data-testid="steward-showcase-panel"
          >
            <span className={styles.badge}>{activeTab.badge}</span>
            <h3>{activeTab.title}</h3>
            <p>{activeTab.summary}</p>
            <ul>
              {activeTab.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            <div className={styles.instrument}>
              <p>{activeTab.codeLabel}</p>
              <pre><code>{activeTab.codeSample}</code></pre>
            </div>
          </div>

          <figure className={styles.plate}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={plate.path}
              alt={meta.alt}
              width={plate.width}
              height={plate.height}
              data-testid="steward-showcase-plate"
            />
            <figcaption>
              <strong>{meta.title}</strong>
              <p>{meta.caption}</p>
              <button
                ref={expandButton}
                type="button"
                className="btn btn-outline"
                aria-haspopup="dialog"
                data-testid="steward-showcase-expand-btn"
                onClick={() => setLightboxOpen(true)}
              >
                <Maximize2 size={15} aria-hidden="true" />
                <span>{showcase.expandPlate}</span>
              </button>
            </figcaption>
          </figure>
        </div>
      </div>

      <MediaLightbox
        open={lightboxOpen}
        src={plate.path}
        alt={meta.alt}
        title={meta.title}
        caption={meta.caption}
        closeLabel={common.closeModal}
        onClose={() => {
          setLightboxOpen(false);
          expandButton.current?.focus();
        }}
      />
    </section>
  );
}
