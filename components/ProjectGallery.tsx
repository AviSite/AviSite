"use client";

import { useRef, useState } from "react";
import PhotoPlaceholder, { STRIPES } from "@/components/PhotoPlaceholder";

export interface GalleryImage {
  label: string;
  tag: string;
  caption: string;
}

/**
 * Swipeable project gallery used in place of a hero on project case-study pages.
 * Universal: with a single image it renders a plain frame (no arrows / dots /
 * counter / swipe); with several it becomes a carousel with prev/next arrows,
 * dot navigation, a slide counter and touch-swipe support.
 *
 * Each slide is still a PhotoPlaceholder — swap for a real <Image> when
 * photography is ready and keep the frame styles.
 */
export default function ProjectGallery({
  images,
  fallbackLabel,
}: {
  images: GalleryImage[];
  fallbackLabel?: string;
}) {
  const slides: GalleryImage[] =
    images.length > 0
      ? images
      : [{ label: fallbackLabel ?? "project photo", tag: "Photo", caption: "" }];

  const [index, setIndex] = useState(0);
  const multiple = slides.length > 1;
  const touchStartX = useRef<number | null>(null);

  const go = (next: number) =>
    setIndex(((next % slides.length) + slides.length) % slides.length);

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? index + 1 : index - 1);
    touchStartX.current = null;
  }

  const current = slides[index];

  return (
    <div>
      <div
        className="avi-project-gallery-frame"
        role={multiple ? "region" : undefined}
        aria-roledescription={multiple ? "carousel" : undefined}
        aria-label={multiple ? "Project photos" : undefined}
        onTouchStart={multiple ? onTouchStart : undefined}
        onTouchEnd={multiple ? onTouchEnd : undefined}
        style={{
          position: "relative",
          borderRadius: "10px",
          overflow: "hidden",
          border: "1px solid #e0e4ea",
          background: "#15233a",
        }}
      >
        <PhotoPlaceholder
          key={index}
          bg={STRIPES.darkHero}
          label={current.label}
          labelStyle={{
            color: "rgba(255,255,255,0.5)",
            border: "1px dashed rgba(255,255,255,0.28)",
            padding: "8px 14px",
            borderRadius: "3px",
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
          style={{ position: "absolute", inset: 0 }}
        >
          {/* tag badge */}
          <span
            style={{
              position: "absolute",
              top: "18px",
              left: "18px",
              background: current.tag === "Before" ? "#15233a" : "#EE6C12",
              color: "#fff",
              fontFamily: "var(--font-barlow-condensed),sans-serif",
              fontWeight: 700,
              fontSize: "13px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "6px 13px",
              borderRadius: "4px",
              boxShadow: "0 6px 18px rgba(0,0,0,0.28)",
            }}
          >
            {current.tag}
          </span>

          {/* slide counter */}
          {multiple && (
            <span
              style={{
                position: "absolute",
                top: "18px",
                right: "18px",
                background: "rgba(21,35,58,0.78)",
                color: "#fff",
                fontFamily: "var(--font-space-grotesk),monospace",
                fontSize: "13px",
                letterSpacing: "0.06em",
                padding: "6px 12px",
                borderRadius: "100px",
              }}
            >
              {index + 1} / {slides.length}
            </span>
          )}
        </PhotoPlaceholder>

        {/* prev / next arrows */}
        {multiple && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => go(index - 1)}
              className="avi-gallery-arrow"
              style={{ left: "16px" }}
            >
              ‹
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => go(index + 1)}
              className="avi-gallery-arrow"
              style={{ right: "16px" }}
            >
              ›
            </button>
          </>
        )}
      </div>

      {/* caption + dots */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
          marginTop: "16px",
          flexWrap: "wrap",
        }}
      >
        {current.caption ? (
          <p style={{ fontSize: "15px", color: "#5a6473", lineHeight: 1.5, margin: 0, maxWidth: "640px" }}>
            {current.caption}
          </p>
        ) : (
          <span />
        )}

        {multiple && (
          <div style={{ display: "flex", gap: "9px", flex: "none" }}>
            {slides.map((s, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Go to photo ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                style={{
                  width: i === index ? "26px" : "10px",
                  height: "10px",
                  borderRadius: "100px",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  background: i === index ? "#EE6C12" : "#cdd4de",
                  transition: "width .2s, background .2s",
                }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
