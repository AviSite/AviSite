import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Page Not Found | AVI Exteriors",
  description:
    "The page you're looking for has moved or no longer exists. Head back to AVI Exteriors — decks, siding and windows across Bucks County, PA.",
  robots: { index: false, follow: true },
};

const eyebrow: React.CSSProperties = {
  fontFamily: "var(--font-barlow-condensed),sans-serif",
  fontWeight: 600,
  fontSize: "15px",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: "#EE6C12",
};

const hubLink: React.CSSProperties = {
  fontFamily: "var(--font-barlow-condensed),sans-serif",
  fontWeight: 600,
  fontSize: "15px",
  letterSpacing: "0.04em",
  color: "rgba(255,255,255,0.72)",
  textDecoration: "none",
};

export default function NotFound() {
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
      }}
    >
      {/* subtle blueprint grid, matching the process section */}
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

        <span style={eyebrow}>Error 404</span>

        <h1
          className="avi-hero-h1"
          style={{
            fontFamily: "var(--font-barlow-condensed),sans-serif",
            fontWeight: 700,
            fontSize: "112px",
            lineHeight: 0.95,
            color: "#ffffff",
            margin: "10px 0 0",
          }}
        >
          Page not found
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
          The page you&rsquo;re looking for has moved, been renamed or never
          existed. Let&rsquo;s get you back to solid ground.
        </p>

        <Link
          href="/"
          style={{
            marginTop: "34px",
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
            textDecoration: "none",
          }}
        >
          Back to home
          <span aria-hidden>&rarr;</span>
        </Link>

        {/* quick links to the three hubs, in case they were after a service */}
        <div
          style={{
            marginTop: "40px",
            paddingTop: "26px",
            borderTop: "1px solid rgba(255,255,255,0.12)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "10px 26px",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-space-grotesk),monospace",
              fontSize: "11px",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            Or jump to
          </span>
          <Link href="/decks" className="avi-404-link" style={hubLink}>
            Decks &amp; Outdoor Living
          </Link>
          <Link href="/siding" className="avi-404-link" style={hubLink}>
            Siding &amp; Exteriors
          </Link>
          <Link href="/windows" className="avi-404-link" style={hubLink}>
            Windows &amp; Doors
          </Link>
        </div>
      </div>
    </main>
  );
}
