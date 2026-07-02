"use client";

import Link from "next/link";
import Image from "next/image";

const eyebrow: React.CSSProperties = {
  fontFamily: "var(--font-barlow-condensed),sans-serif",
  fontWeight: 600,
  fontSize: "15px",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: "#EE6C12",
};

/**
 * Runtime error boundary — mirrors the 404 page design so a crash never shows
 * the bare Next.js error screen. Keeps a phone number and a way back visible.
 */
export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        padding: "64px 24px",
        background: "#15233a",
        overflow: "hidden",
        fontFamily: "var(--font-barlow),sans-serif",
      }}
    >
      {/* subtle blueprint grid, matching the 404 page */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(125,150,190,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(125,150,190,0.06) 1px,transparent 1px)",
          backgroundSize: "46px 46px",
        }}
      />
      {/* orange accent edge */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "5px",
          background: "#EE6C12",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          maxWidth: "560px",
        }}
      >
        <Link href="/" style={{ display: "block", marginBottom: "28px" }}>
          <Image
            src="/logo-light.png"
            alt="AVI Exteriors LLC"
            width={944}
            height={720}
            priority
            style={{ height: "92px", width: "auto", display: "block" }}
          />
        </Link>

        <span style={eyebrow}>Something went wrong</span>

        <h1
          className="avi-hero-h1"
          style={{
            fontFamily: "var(--font-barlow-condensed),sans-serif",
            fontWeight: 700,
            fontSize: "72px",
            lineHeight: 0.95,
            color: "#ffffff",
            margin: "10px 0 0",
          }}
        >
          We hit a snag
        </h1>

        <p
          style={{
            fontSize: "17px",
            lineHeight: 1.7,
            color: "rgba(255,255,255,0.7)",
            margin: "18px 0 0",
            maxWidth: "440px",
          }}
        >
          An unexpected error occurred loading this page. Try again, or give us
          a call — we&rsquo;re happy to help either way.
        </p>

        <div
          style={{
            marginTop: "34px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "12px",
          }}
        >
          <button
            type="button"
            onClick={() => reset()}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "9px",
              background: "#EE6C12",
              color: "#ffffff",
              fontFamily: "var(--font-barlow-condensed),sans-serif",
              fontWeight: 700,
              fontSize: "16px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "15px 30px",
              borderRadius: "3px",
              border: "none",
              cursor: "pointer",
            }}
          >
            Try again
          </button>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "9px",
              border: "2px solid rgba(255,255,255,0.55)",
              color: "#ffffff",
              fontFamily: "var(--font-barlow-condensed),sans-serif",
              fontWeight: 700,
              fontSize: "16px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              padding: "13px 28px",
              borderRadius: "3px",
              textDecoration: "none",
            }}
          >
            Back to home
          </Link>
        </div>

        <div
          style={{
            marginTop: "40px",
            paddingTop: "26px",
            borderTop: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <a
            href="tel:8023213332"
            style={{
              fontFamily: "var(--font-barlow-condensed),sans-serif",
              fontWeight: 700,
              fontSize: "22px",
              color: "#ffffff",
              textDecoration: "none",
            }}
          >
            (802) 321-3332
          </a>
          <div
            style={{
              fontSize: "14px",
              color: "rgba(255,255,255,0.5)",
              marginTop: "4px",
            }}
          >
            info@aviexteriors.com · Mon–Sat 8am–6pm
          </div>
        </div>
      </div>
    </main>
  );
}
