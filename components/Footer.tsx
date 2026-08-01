"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const heading: React.CSSProperties = {
  fontFamily: "var(--font-barlow-condensed),sans-serif",
  fontWeight: 700,
  fontSize: "15px",
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: "#fff",
  marginBottom: "16px",
};

const colLink: React.CSSProperties = {
  fontSize: "15px",
  color: "#aab4c2",
  textDecoration: "none",
};

const legalLink: React.CSSProperties = {
  fontSize: "13px",
  color: "#74859a",
  textDecoration: "none",
};

export default function Footer() {
  const pathname = usePathname();

  // Same rule as the Navbar: pages without their own #estimate form (project
  // pages, privacy) send the CTA to the hub's / landing form instead of a dead
  // local anchor.
  const projectHub = pathname.match(/^\/(decks|siding|windows)\/projects\//)?.[1];
  const hasLocalForm =
    pathname === "/" || /^\/(decks|siding|windows)(\/[\w-]+)?\/?$/.test(pathname);
  const contactHref = projectHub
    ? `/${projectHub}#estimate`
    : hasLocalForm
      ? "#estimate"
      : "/#estimate";

  return (
    <footer
      className="avi-pad"
      style={{
        background: "#15233a",
        color: "#aab4c2",
        padding: "60px 56px 30px",
      }}
    >
      <div
        className="avi-grid-4"
        style={{
          display: "grid",
          gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
          gap: "40px",
          paddingBottom: "42px",
          borderBottom: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <div>
          <Image
            src="/logo-light.png"
            alt="AVI Exteriors LLC"
            width={63}
            height={48}
            style={{ height: "48px", width: "auto", display: "block" }}
          />
          <p
            style={{
              fontSize: "15px",
              lineHeight: 1.6,
              color: "#8ea0b4",
              marginTop: "18px",
              maxWidth: "300px",
            }}
          >
            Locally owned exterior contractor serving Greater Philadelphia,
            Bucks County and Central NJ since 2021.
          </p>
          <div style={{ marginTop: "18px" }}>
            <a
              href="tel:8023213332"
              style={{
                fontFamily: "var(--font-barlow-condensed),sans-serif",
                fontWeight: 700,
                fontSize: "22px",
                color: "#fff",
                textDecoration: "none",
              }}
            >
              (802) 321-3332
            </a>
          </div>
          <div style={{ fontSize: "14px", color: "#8ea0b4", marginTop: "4px" }}>
            info@aviexteriors.com
          </div>
        </div>

        <div>
          <h4 style={heading}>Services</h4>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "11px" }}
          >
            <Link href="/decks" style={colLink}>
              Decks, Fencing &amp; Outdoor Living
            </Link>
            <Link href="/siding" style={colLink}>
              Siding &amp; Exteriors
            </Link>
            <Link href="/windows" style={colLink}>
              Windows &amp; Doors
            </Link>
            <a href={contactHref} style={colLink}>
              Free Estimate
            </a>
          </div>
        </div>

        <div>
          <h4 style={heading}>Service area</h4>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "11px" }}
          >
            <Link href="/#service-area" style={colLink}>
              Levittown, PA
            </Link>
            <Link href="/#service-area" style={colLink}>
              Philadelphia, PA
            </Link>
            <Link href="/#service-area" style={colLink}>
              Trenton, NJ
            </Link>
            <Link href="/#service-area" style={colLink}>
              Doylestown, PA
            </Link>
          </div>
        </div>

        <div>
          <h4 style={heading}>Company</h4>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "11px" }}
          >
            <Link href="/#about" style={colLink}>
              About AVI
            </Link>
            <Link href="/#projects" style={colLink}>
              Our Projects
            </Link>
            <Link href="/#reviews" style={colLink}>
              Reviews
            </Link>
            <a href={contactHref} style={colLink}>
              Contact
            </a>
          </div>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "14px",
          paddingTop: "22px",
        }}
      >
        <span style={{ fontSize: "13px", color: "#74859a" }}>
          © 2026 AVI Exteriors LLC · PA HIC #PA217739 · Licensed &amp; Insured
        </span>
        <div style={{ display: "flex", gap: "24px" }}>
          <Link href="/privacy" style={legalLink}>
            Privacy Policy
          </Link>
          <Link href="/terms" style={legalLink}>
            Terms of Service
          </Link>
        </div>
      </div>
    </footer>
  );
}
