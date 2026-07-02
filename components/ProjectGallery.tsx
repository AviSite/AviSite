"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import PhotoPlaceholder, { STRIPES } from "@/components/PhotoPlaceholder";

export interface GalleryImage {
  label: string;
  tag: string;
  caption: string;
  /** Real photo source (e.g. "/siding/1 siding/2.webp"). Falls back to the striped placeholder when unset. */
  src?: string;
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
        {/* blurred backdrop: a zoomed copy of the same photo fills the side gaps
            so portrait / odd-ratio shots never sit on empty bars */}
        {current.src && (
          <div key={`bg-${index}`} style={{ position: "absolute", inset: 0, overflow: "hidden" }} aria-hidden>
            <Image
              src={current.src}
              alt=""
              fill
              quality={30}
              // Blurred by 28px anyway — a small variant looks identical and is
              // a fraction of the download of the old full-width request.
              sizes="400px"
              style={{
                objectFit: "cover",
                filter: "blur(28px) saturate(1.1)",
                transform: "scale(1.12)",
              }}
            />
            <div style={{ position: "absolute", inset: 0, background: "rgba(13,21,36,0.42)" }} />
          </div>
        )}

        <PhotoPlaceholder
          key={index}
          bg={current.src ? "none" : STRIPES.darkHero}
          src={current.src}
          alt={current.caption || current.label}
          priority={index === 0}
          fit="contain"
          quality={90}
          sizes="(max-width: 980px) 100vw, 1400px"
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
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden focusable="false">
                <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => go(index + 1)}
              className="avi-gallery-arrow"
              style={{ right: "16px" }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden focusable="false">
                <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </>
        )}

        {/* Hidden preload of the neighboring slides so swiping shows them
            instantly instead of waiting on the network. Same sizes/quality as
            the visible slide -> same optimized URL -> warm browser cache.
            loading="eager" is required: lazy images inside display:none never
            fire. */}
        {multiple && (
          <div style={{ display: "none" }} aria-hidden>
            {[(index + 1) % slides.length, (index - 1 + slides.length) % slides.length]
              .filter((i, pos, arr) => i !== index && arr.indexOf(i) === pos)
              .map((i) =>
                slides[i].src ? (
                  <Image
                    key={slides[i].src}
                    src={slides[i].src!}
                    alt=""
                    width={1400}
                    height={900}
                    quality={90}
                    sizes="(max-width: 980px) 100vw, 1400px"
                    loading="eager"
                  />
                ) : null
              )}
          </div>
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
