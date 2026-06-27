"use client";

import { useState } from "react";
import type { Faq } from "@/lib/types";

/**
 * Reusable FAQ accordion (the right-hand column). One item open at a time;
 * the open card flips to dark navy with white text and the "+" rotates to "×".
 * Defaults to the first item open.
 */
export default function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {faqs.map((f, i) => {
        const open = openFaq === i;
        const num = String(i + 1).padStart(2, "0");
        return (
          <div
            key={i}
            style={{
              border: open ? "1px solid #15497E" : "1px solid #e0e4ea",
              background: open ? "#15233a" : "#ffffff",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: open
                ? "0 18px 44px -22px rgba(21,35,58,0.55)"
                : "0 1px 2px rgba(21,35,58,0.04)",
              transition:
                "background .3s ease, border-color .3s ease, box-shadow .3s ease",
            }}
          >
            <button
              onClick={() => setOpenFaq(open ? -1 : i)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                width: "100%",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                padding: "20px 22px",
                fontFamily: "var(--font-barlow-condensed),sans-serif",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-space-grotesk),monospace",
                  fontSize: "13px",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  flex: "none",
                  color: open ? "#EE6C12" : "#c4bdb1",
                  transition: "color .25s ease",
                }}
              >
                {num}
              </span>
              <h3
                style={{
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 700,
                  fontSize: "22px",
                  margin: 0,
                  color: open ? "#ffffff" : "#15233a",
                  transition: "color .25s ease",
                }}
              >
                {f.q}
              </h3>
              <span style={{ flex: 1 }} />
              <span
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "100px",
                  flex: "none",
                  position: "relative",
                  background: open ? "#EE6C12" : "#f0ede7",
                  transform: open ? "rotate(45deg)" : "rotate(0deg)",
                  transition:
                    "transform .38s cubic-bezier(.4,0,.2,1), background .25s ease",
                }}
              >
                {/* plus drawn from two bars so it's always pixel-centered */}
                <span
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: "14px",
                    height: "2px",
                    background: open ? "#ffffff" : "#9a948a",
                    transform: "translate(-50%,-50%)",
                    transition: "background .25s ease",
                  }}
                />
                <span
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: "2px",
                    height: "14px",
                    background: open ? "#ffffff" : "#9a948a",
                    transform: "translate(-50%,-50%)",
                    transition: "background .25s ease",
                  }}
                />
              </span>
            </button>
            <div
              style={{
                display: "grid",
                gridTemplateRows: open ? "1fr" : "0fr",
                transition: "grid-template-rows .38s cubic-bezier(.4,0,.2,1)",
              }}
            >
              <div style={{ overflow: "hidden", minHeight: 0 }}>
                <p
                  style={{
                    fontSize: "16px",
                    color: "#b8c3d1",
                    lineHeight: 1.6,
                    maxWidth: "620px",
                    padding: "0 22px 24px 54px",
                  }}
                >
                  {f.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
