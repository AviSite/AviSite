"use client";

import { useState } from "react";
import { submitToFormspree } from "@/lib/formspree";

const labelStyle: React.CSSProperties = {
  fontFamily: "var(--font-barlow-condensed),sans-serif",
  fontWeight: 600,
  fontSize: "13px",
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: "#5a6473",
};

const inputStyle: React.CSSProperties = {
  border: "1px solid #d8d4cb",
  borderRadius: "5px",
  padding: "12px 14px",
  fontFamily: "var(--font-barlow),sans-serif",
  fontSize: "16px",
  color: "#15233a",
  background: "#f8f9fc",
  outline: "none",
};

const field: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "6px",
};

/**
 * Service-page estimate block: dark section with left info column + right white
 * form (a <select> for the service-specific project type). The page wraps this
 * in <section id="estimate">.
 */
export default function ServiceEstimateForm({
  title,
  subhead = "Tell us a little about your project and we'll schedule a no-pressure on-site visit.",
  selectLabel,
  selectOptions,
  textareaPlaceholder,
}: {
  title: string;
  subhead?: string;
  selectLabel: string;
  selectOptions: string[];
  textareaPlaceholder: string;
}) {
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const data = new FormData(e.currentTarget);
    data.set("source", title);
    // Stamp the exact page the request came from (hidden, sent to Formspree).
    data.set("page_path", window.location.pathname);
    data.set("page_url", window.location.href);
    data.set(
      "_subject",
      `New estimate request — ${title} · ${window.location.pathname}`,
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
    <div
      className="avi-grid-2-uneven"
      style={{
        display: "grid",
        gridTemplateColumns: "0.8fr 1.2fr",
        gap: "54px",
        alignItems: "start",
      }}
    >
      {/* left: info */}
      <div>
        <span
          style={{
            fontFamily: "var(--font-barlow-condensed),sans-serif",
            fontWeight: 600,
            fontSize: "15px",
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#EE6C12",
          }}
        >
          Free estimate
        </span>
        <h2
          className="avi-h2"
          style={{
            fontFamily: "var(--font-barlow-condensed),sans-serif",
            fontWeight: 700,
            fontSize: "44px",
            lineHeight: 1,
            color: "#fff",
            marginTop: "8px",
          }}
        >
          {title}
        </h2>
        <p
          style={{
            fontSize: "17px",
            color: "#aab4c2",
            lineHeight: 1.6,
            marginTop: "14px",
          }}
        >
          {subhead}
        </p>
        <div
          style={{
            marginTop: "28px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <a
            href="tel:8023213332"
            style={{
              fontFamily: "var(--font-barlow-condensed),sans-serif",
              fontWeight: 700,
              fontSize: "26px",
              color: "#fff",
              textDecoration: "none",
            }}
          >
            (802) 321-3332
          </a>
          <span style={{ fontSize: "15px", color: "#8ea0b4" }}>
            info@aviexteriors.com
          </span>
          <span style={{ fontSize: "15px", color: "#8ea0b4" }}>
            Mon–Sat 8am–6pm
          </span>
        </div>
      </div>

      {/* right: form */}
      <form
        onSubmit={handleSubmit}
        className="avi-form-2col avi-form-pad"
        style={{
          background: "#fff",
          borderRadius: "10px",
          padding: "32px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "16px",
        }}
      >
        {sent ? (
          <div style={{ gridColumn: "1 / -1", padding: "24px 0" }}>
            <h3
              style={{
                fontFamily: "var(--font-barlow-condensed),sans-serif",
                fontWeight: 700,
                fontSize: "30px",
                color: "#15233a",
              }}
            >
              Thanks — request received.
            </h3>
            <p
              style={{
                fontSize: "16px",
                color: "#5a6473",
                lineHeight: 1.6,
                marginTop: "10px",
              }}
            >
              We&apos;ll reach out within one business day to schedule your free,
              no-pressure on-site visit.
            </p>
          </div>
        ) : (
          <>
            <div style={field}>
              <label htmlFor="sest-name" style={labelStyle}>Full name</label>
              <input
                id="sest-name"
                className="avi-input"
                type="text"
                name="name"
                required
                minLength={2}
                maxLength={80}
                autoComplete="name"
                placeholder="Jane Smith"
                style={inputStyle}
              />
            </div>
            <div style={field}>
              <label htmlFor="sest-phone" style={labelStyle}>Phone</label>
              <input
                id="sest-phone"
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
            <div style={field}>
              <label htmlFor="sest-email" style={labelStyle}>Email</label>
              <input
                id="sest-email"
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
            <div style={field}>
              <label htmlFor="sest-project-type" style={labelStyle}>{selectLabel}</label>
              <select
                id="sest-project-type"
                className="avi-input"
                name="projectType"
                required
                style={inputStyle}
              >
                {selectOptions.map((opt) => (
                  <option key={opt}>{opt}</option>
                ))}
              </select>
            </div>
            <div style={{ ...field, gridColumn: "1 / -1" }}>
              <label htmlFor="sest-address" style={labelStyle}>Project address</label>
              <input
                id="sest-address"
                className="avi-input"
                type="text"
                name="address"
                autoComplete="street-address"
                maxLength={120}
                placeholder="Street, city, ZIP"
                style={inputStyle}
              />
            </div>
            <div style={{ ...field, gridColumn: "1 / -1" }}>
              <label htmlFor="sest-details" style={labelStyle}>Tell us about your project</label>
              <textarea
                id="sest-details"
                className="avi-textarea"
                name="details"
                rows={3}
                maxLength={1500}
                placeholder={textareaPlaceholder}
                style={{ ...inputStyle, resize: "vertical" }}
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
                  gridColumn: "1 / -1",
                  fontSize: "14px",
                  color: "#c0392b",
                  lineHeight: 1.5,
                }}
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              style={{
                gridColumn: "1 / -1",
                background: "#EE6C12",
                color: "#fff",
                fontFamily: "var(--font-barlow-condensed),sans-serif",
                fontWeight: 700,
                fontSize: "18px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                padding: "16px",
                border: "none",
                borderRadius: "5px",
                cursor: submitting ? "wait" : "pointer",
                opacity: submitting ? 0.7 : 1,
                marginTop: "4px",
              }}
              className="btn-orange"
            >
              {submitting ? "Sending…" : "Request My Free Estimate"}
            </button>
            <p
              style={{
                gridColumn: "1 / -1",
                fontSize: "13px",
                color: "#868d9a",
                textAlign: "center",
              }}
            >
              No spam, no obligation. We only use your info to prepare your
              estimate. See our{" "}
              <a href="/privacy" style={{ color: "#EE6C12", textDecoration: "none" }}>
                Privacy Policy
              </a>{" "}
              and{" "}
              <a href="/terms" style={{ color: "#EE6C12", textDecoration: "none" }}>
                Terms of Service
              </a>
              .
            </p>
          </>
        )}
      </form>
    </div>
  );
}
