"use client";

import { useEffect, useRef, useState } from "react";
import type { Testimonial } from "@/lib/types";

/**
 * Two-letter monogram from the reviewer's name (first name initial + surname
 * initial, e.g. "Dana & Mike R." -> "DR"), so the avatar reads like a real
 * initials badge rather than a single placeholder letter. Falls back to the
 * data's `initials` field if a name has no usable words.
 */
function monogram(name: string, fallback: string) {
  const words = name.split(/[\s.&]+/).filter((w) => /[a-z]/i.test(w));
  if (words.length === 0) return fallback.toUpperCase();
  const first = words[0][0];
  const last = words.length > 1 ? words[words.length - 1][0] : "";
  return (first + last).toUpperCase();
}

/**
 * Reusable reviews block: left heading + dot-nav, right auto-rotating testimonial
 * cards. Auto-advances every 6000ms; clicking a dot jumps and resets the timer.
 * The page wraps this in its own <section> (padding/background differ per page).
 */
export default function ReviewsCarousel({
  badge,
  heading,
  subhead,
  testimonials,
  cardFontSize = 22,
  rightMinHeight = 430,
  ctaHref,
  ctaLabel,
}: {
  badge: string;
  heading: string;
  subhead: string;
  testimonials: Testimonial[];
  cardFontSize?: number;
  rightMinHeight?: number;
  /** Optional CTA shown under the dot-nav (landing only — service pages omit it). */
  ctaHref?: string;
  ctaLabel?: string;
}) {
  const [activeIdx, setActiveIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((a) => (a + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length, activeIdx]);

  const go = (next: number) =>
    setActiveIdx(((next % testimonials.length) + testimonials.length) % testimonials.length);

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
  }
  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 40) go(activeIdx + (dx < 0 ? 1 : -1));
    touchStartX.current = null;
  }

  return (
    <div
      className="avi-grid-2 avi-reviews-grid"
      style={{
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "64px",
        alignItems: "center",
      }}
    >
      {/* heading + subhead (mobile: 1st; desktop: top-left) */}
      <div className="avi-reviews-text">
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(238,108,18,0.1)",
            color: "#EE6C12",
            fontFamily: "var(--font-barlow-condensed),sans-serif",
            fontWeight: 700,
            fontSize: "14px",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            padding: "7px 15px",
            borderRadius: "100px",
          }}
        >
          <span style={{ fontSize: "13px" }}>★</span>
          <span>{badge}</span>
        </div>
        <h2
          className="avi-h2"
          style={{
            fontFamily: "var(--font-barlow-condensed),sans-serif",
            fontWeight: 700,
            fontSize: "50px",
            lineHeight: 0.98,
            color: "#15233a",
            marginTop: "18px",
            maxWidth: "460px",
          }}
        >
          {heading}
        </h2>
        <p
          style={{
            fontSize: "18px",
            color: "#5a6473",
            lineHeight: 1.55,
            marginTop: "16px",
            maxWidth: "440px",
          }}
        >
          {subhead}
        </p>
      </div>

      {/* rating + dot nav + CTA (mobile: 3rd, below the card; desktop: bottom-left) */}
      <div className="avi-reviews-foot">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-barlow-condensed),sans-serif",
              fontWeight: 700,
              fontSize: "34px",
              color: "#15233a",
              lineHeight: 1,
            }}
          >
            4.9
          </span>
          <div>
            <div
              style={{ color: "#EE6C12", fontSize: "15px", letterSpacing: "2px" }}
            >
              ★★★★★
            </div>
            <div style={{ fontSize: "13px", color: "#5a6473", marginTop: "2px" }}>
              90+ verified reviews
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "11px",
            marginTop: "32px",
          }}
        >
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIdx(i)}
              aria-label="View review"
              style={{
                height: "10px",
                borderRadius: "100px",
                border: "none",
                padding: 0,
                cursor: "pointer",
                transition: "all .3s ease",
                width: i === activeIdx ? "42px" : "10px",
                background: i === activeIdx ? "#EE6C12" : "rgba(21,35,58,0.2)",
              }}
            />
          ))}
        </div>
        {ctaHref && ctaLabel && (
          <a
            href={ctaHref}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              marginTop: "34px",
              background: "#EE6C12",
              color: "#fff",
              fontFamily: "var(--font-barlow-condensed),sans-serif",
              fontWeight: 700,
              fontSize: "17px",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "15px 28px",
              borderRadius: "4px",
              textDecoration: "none",
            }}
          >
            {ctaLabel}
            <span style={{ fontSize: "16px" }}>→</span>
          </a>
        )}
      </div>

      {/* right: rotating cards — clip horizontally so the off-screen (next)
          card and decorative corners can't bleed past the column edge.
          Touch-swipe enabled for phone / tablet. */}
      <div
        className="avi-reviews-cards"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        style={{
          position: "relative",
          minHeight: `${rightMinHeight}px`,
          overflowX: "clip",
          overflowClipMargin: "26px",
          touchAction: "pan-y",
        }}
      >
        <div
          style={{
            position: "absolute",
            bottom: "-22px",
            left: "-22px",
            width: "88px",
            height: "88px",
            borderRadius: "16px",
            background: "rgba(238,108,18,0.07)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "-22px",
            right: "-22px",
            width: "88px",
            height: "88px",
            borderRadius: "16px",
            background: "rgba(21,73,126,0.07)",
          }}
        />
        {testimonials.map((t, i) => {
          const on = i === activeIdx;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                inset: 0,
                transition: "opacity .55s ease, transform .55s ease",
                opacity: on ? 1 : 0,
                transform: on
                  ? "translateX(0) scale(1)"
                  : "translateX(56px) scale(0.94)",
                zIndex: on ? 10 : 0,
                pointerEvents: on ? "auto" : "none",
              }}
            >
              <div
                style={{
                  background: "#15233a",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "14px",
                  padding: "38px",
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  boxShadow: "0 18px 44px rgba(21,35,58,0.22)",
                }}
              >
                <div
                  style={{
                    color: "#EE6C12",
                    fontSize: "18px",
                    letterSpacing: "3px",
                  }}
                >
                  ★★★★★
                </div>
                <div style={{ flex: 1, marginTop: "20px" }}>
                  <p
                    className="avi-review-quote"
                    style={{
                      fontSize: `${cardFontSize}px`,
                      color: "#dce6f2",
                      lineHeight: 1.6,
                      fontWeight: 500,
                    }}
                  >
                    {t.content}
                  </p>
                </div>
                <div
                  style={{
                    height: "1px",
                    background: "rgba(255,255,255,0.12)",
                    margin: "24px 0",
                  }}
                />
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                  }}
                >
                  <div
                    style={{
                      flex: "none",
                      position: "relative",
                      width: "52px",
                      height: "52px",
                    }}
                  >
                    <div
                      style={{
                        width: "52px",
                        height: "52px",
                        borderRadius: "100px",
                        background:
                          "linear-gradient(140deg,#f7913c 0%,#ee6c12 55%,#cf5a07 100%)",
                        color: "#fff",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "var(--font-barlow-condensed),sans-serif",
                        fontWeight: 700,
                        fontSize: "19px",
                        letterSpacing: "0.5px",
                        textShadow: "0 1px 2px rgba(89,30,0,0.35)",
                        boxShadow:
                          "inset 0 1px 1px rgba(255,255,255,0.35), 0 0 0 1px rgba(255,255,255,0.16), 0 0 0 5px rgba(238,108,18,0.14), 0 8px 18px rgba(0,0,0,0.30)",
                      }}
                    >
                      {monogram(t.name, t.initials)}
                    </div>
                    {/* verified-reviewer badge */}
                    <div
                      style={{
                        position: "absolute",
                        right: "-3px",
                        bottom: "-3px",
                        width: "20px",
                        height: "20px",
                        borderRadius: "100px",
                        background: "#fff",
                        border: "2.5px solid #15233a",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                      aria-hidden
                    >
                      <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
                        <path
                          d="M1.5 6.2l2.7 2.8L10.5 3"
                          stroke="#ee6c12"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-barlow),sans-serif",
                        fontWeight: 600,
                        fontSize: "16px",
                        color: "#fff",
                      }}
                    >
                      {t.name}
                    </div>
                    <div
                      style={{
                        fontSize: "14px",
                        color: "#9fb0c4",
                        marginTop: "2px",
                      }}
                    >
                      {t.tag}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
