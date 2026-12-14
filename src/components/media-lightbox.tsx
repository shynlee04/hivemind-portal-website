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
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "Tab") {
        event.preventDefault();
        closeButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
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
      <div className={styles.dialog} data-testid="media-lightbox-dialog">
        <div className={styles.head} data-testid="media-lightbox-head">
          <h3 className={styles.title}>{title}</h3>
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
        <div className={styles.body}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} className={styles.img} />
        </div>
        <p className={styles.caption}>{caption}</p>
      </div>
    </div>
  );
}
