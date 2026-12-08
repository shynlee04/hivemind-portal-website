"use client";

import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import styles from "./media-lightbox.module.css";

export function MediaLightbox({
  open,
  src,
  alt,
  title,
  caption,
  closeLabel,
  onClose,
}: {
  readonly open: boolean;
  readonly src: string;
  readonly alt: string;
  readonly title: string;
  readonly caption: string;
  readonly closeLabel: string;
  readonly onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-testid="media-lightbox"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className={styles.dialog}>
        <div className={styles.header}>
          <div>
            <h3 className={styles.title}>{title}</h3>
            <p className={styles.caption}>{caption}</p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className={styles.closeBtn}
            aria-label={closeLabel}
            data-testid="media-lightbox-close"
            onClick={onClose}
          >
            <X size={18} aria-hidden="true" />
            <span>{closeLabel}</span>
          </button>
        </div>
        <div className={styles.imageWrap}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className={styles.image} />
        </div>
      </div>
    </div>
  );
}
