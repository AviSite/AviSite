"use client";

import { useState } from "react";
import { submitToFormspree } from "@/lib/formspree";

const SERVICES = ["Decks", "Fencing", "Siding", "Windows & Doors"];

const labelStyle: React.CSSProperties = {
  fontFamily: "var(--font-barlow-condensed),sans-serif",
  fontWeight: 700,
  fontSize: "14px",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "#15233a",
};

const inputStyle: React.CSSProperties = {
  fontFamily: "var(--font-barlow),sans-serif",
  fontSize: "16px",
  color: "#15233a",
  background: "#f8f9fc",
  border: "1px solid #d2d7df",
  borderRadius: "8px",
  padding: "13px 15px",
  outline: "none",
};

const fieldWrap: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

function Check() {
  return (
    <span
      style={{
        width: "30px",
        height: "30px",
        borderRadius: "100px",
        background: "rgba(238,108,18,0.16)",
        color: "#EE6C12",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "var(--font-barlow-condensed),sans-serif",
        fontWeight: 700,
        fontSize: "16px",
        flex: "none",
      }}
    >
      ✓
    </span>
  );
}

export default function LandingEstimateForm() {
  const [service, setService] = useState("Decks");
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const data = new FormData(e.currentTarget);
    data.set("service", service);
    data.set("source", "Landing estimate form");
    // Stamp the exact page the request came from (hidden, sent to Formspree).
    data.set("page_path", window.location.pathname);
    data.set("page_url", window.location.href);
    data.set(
      "_subject",
      `New estimate request — ${service} · ${window.location.pathname}`,
    );
    setSubmitting(true);
    setError(null);
    try {
      await submitToFormspree(data);
      setSent(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="avi-grid-2-uneven"
      style={{
        display: "grid",
        gridTemplateColumns: "0.82fr 1.18fr",
        background: "#ffffff",
        border: "1px solid #e0e4ea",
        borderRadius: "16px",
        overflow: "hidden",
        boxShadow: "0 30px 70px -40px rgba(21,35,58,0.5)",
      }}
    >
      {/* info panel */}
      <div
        className="avi-form-info"
        style={{
          position: "relative",
          background: "#15233a",
          padding: "52px 46px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(125,150,190,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(125,150,190,0.06) 1px,transparent 1px)",
            backgroundSize: "42px 42px",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            bottom: 0,
            width: "5px",
            background: "#EE6C12",
          }}
        />
        <div style={{ position: "relative", zIndex: 2 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "9px",
              marginBottom: "18px",
            }}
          >
            <span style={{ width: "28px", height: "3px", background: "#EE6C12" }} />
            <span
              style={{
                fontFamily: "var(--font-space-grotesk),monospace",
                fontWeight: 500,
                fontSize: "13px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#EE6C12",
              }}
            >
              Free estimate
            </span>
          </div>
          <h2
            className="avi-h2"
            style={{
              fontFamily: "var(--font-barlow-condensed),sans-serif",
              fontWeight: 700,
              fontSize: "46px",
              lineHeight: 0.98,
              color: "#fff",
              maxWidth: "380px",
            }}
          >
            Let&apos;s price out your project.
          </h2>
          <p
            style={{
              fontSize: "17px",
              color: "#9fb0c4",
              lineHeight: 1.6,
              marginTop: "18px",
              maxWidth: "380px",
            }}
          >
            Tell us a little about what you need. We&apos;ll reach out within one
            business day to schedule your free, no-pressure estimate.
          </p>
        </div>
        <div
          style={{
            position: "relative",
            zIndex: 2,
            display: "flex",
            flexDirection: "column",
            gap: "16px",
            marginTop: "40px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "13px" }}>
            <Check />
            <span style={{ fontSize: "16px", color: "#cfd8e3" }}>
              Response within one business day
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "13px" }}>
            <Check />
            <span style={{ fontSize: "16px", color: "#cfd8e3" }}>
              No obligation, no pressure
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "13px" }}>
            <Check />
            <span style={{ fontSize: "16px", color: "#cfd8e3" }}>
              Prefer to talk?{" "}
              <a
                href="tel:8023213332"
                style={{
                  color: "#fff",
                  textDecoration: "none",
                  fontWeight: 600,
                  borderBottom: "1px solid rgba(255,255,255,0.4)",
                }}
              >
                (802) 321-3332
              </a>
            </span>
          </div>
        </div>
      </div>

      {/* form card */}
      <div className="avi-form-card" style={{ padding: "48px 46px" }}>
        {sent ? (
          <div
            style={{
              minHeight: "320px",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              justifyContent: "center",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-barlow-condensed),sans-serif",
                fontWeight: 700,
                fontSize: "34px",
                color: "#15233a",
              }}
            >
              Thanks — we&apos;ll be in touch.
            </h3>
            <p
              style={{
                fontSize: "16px",
                color: "#5a6473",
                lineHeight: 1.6,
                marginTop: "10px",
                maxWidth: "420px",
              }}
            >
              Your request is in. We&apos;ll reach out within one business day to
              schedule your free, no-pressure estimate.
            </p>
          </div>
        ) : (
          <>
            <div
              className="avi-form-2col"
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "22px 24px",
              }}
            >
              <div style={fieldWrap}>
                <label htmlFor="lest-name" style={labelStyle}>Full name</label>
                <input
                  id="lest-name"
                  className="avi-input"
                  type="text"
                  name="name"
                  required
                  minLength={2}
                  maxLength={80}
                  autoComplete="name"
                  placeholder="Jane Homeowner"
                  style={inputStyle}
                />
              </div>
              <div style={fieldWrap}>
                <label htmlFor="lest-phone" style={labelStyle}>Phone</label>
                <input
                  id="lest-phone"
                  className="avi-input"
                  type="tel"
                  name="phone"
                  required
                  inputMode="tel"
                  autoComplete="tel"
                  pattern="[0-9()+\-.\s]{7,}"
                  title="Enter a valid phone number (at least 7 digits)."
                  maxLength={25}
                  placeholder="(215) 555-0100"
                  style={inputStyle}
                />
              </div>
              <div style={fieldWrap}>
                <label htmlFor="lest-email" style={labelStyle}>Email</label>
                <input
                  id="lest-email"
                  className="avi-input"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  maxLength={120}
                  placeholder="jane@email.com"
                  style={inputStyle}
                />
              </div>
              <div style={fieldWrap}>
                <label htmlFor="lest-address" style={labelStyle}>Address / Zip</label>
                <input
                  id="lest-address"
                  className="avi-input"
                  type="text"
                  name="address"
                  autoComplete="street-address"
                  maxLength={120}
                  placeholder="Levittown, PA 19054"
                  style={inputStyle}
                />
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                marginTop: "22px",
              }}
            >
              {/* Not a real <label> — it names the button group, not a form control. */}
              <span id="lest-service-label" style={labelStyle}>Service needed</span>
              <div
                role="group"
                aria-labelledby="lest-service-label"
                style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}
              >
                {SERVICES.map((s) => {
                  const on = service === s;
                  return (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setService(s)}
                      style={{
                        fontFamily: "var(--font-barlow-condensed),sans-serif",
                        fontWeight: 700,
                        fontSize: "16px",
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        cursor: "pointer",
                        padding: "12px 24px",
                        borderRadius: "8px",
                        border: on ? "1px solid #EE6C12" : "1px solid #d2d7df",
                        background: on ? "#EE6C12" : "#f8f9fc",
                        color: on ? "#ffffff" : "#5a6473",
                        transition:
                          "background .2s ease, color .2s ease, border-color .2s ease",
                      }}
                    >
                      {s}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "8px",
                marginTop: "22px",
              }}
            >
              <label htmlFor="lest-details" style={labelStyle}>Project details</label>
              <textarea
                id="lest-details"
                className="avi-textarea"
                name="details"
                rows={3}
                maxLength={1500}
                placeholder="Tell us a bit about the project — size, timeline, anything we should know."
                style={{ ...inputStyle, resize: "vertical", lineHeight: 1.5 }}
              />
            </div>

            {/* honeypot — bots fill this, humans never see it */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden
              style={{ display: "none" }}
            />

            {error && (
              <p
                role="alert"
                style={{
                  marginTop: "18px",
                  fontSize: "14px",
                  color: "#c0392b",
                  lineHeight: 1.5,
                }}
              >
                {error}
              </p>
            )}

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "20px",
                marginTop: error ? "14px" : "28px",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontSize: "13px",
                  color: "#8a8579",
                  maxWidth: "320px",
                  lineHeight: 1.45,
                }}
              >
                By submitting you agree to be contacted about your estimate and
                to our{" "}
                <a
                  href="/privacy"
                  style={{ color: "#EE6C12", textDecoration: "none" }}
                >
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a
                  href="/terms"
                  style={{ color: "#EE6C12", textDecoration: "none" }}
                >
                  Terms of Service
                </a>
                . We never share your information.
              </span>
              <button
                type="submit"
                className="btn-orange"
                disabled={submitting}
                style={{
                  background: "#EE6C12",
                  color: "#fff",
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 700,
                  fontSize: "18px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "16px 34px",
                  border: "none",
                  borderRadius: "6px",
                  cursor: submitting ? "wait" : "pointer",
                  opacity: submitting ? 0.7 : 1,
                  whiteSpace: "nowrap",
                }}
              >
                {submitting ? "Sending…" : "Request My Free Estimate"}
              </button>
            </div>
          </>
        )}
      </div>
    </form>
  );
}
