import Link from "next/link";
import Image from "next/image";

const heading: React.CSSProperties = {
  fontFamily: "'Barlow Condensed',sans-serif",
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
            width={160}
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
            Locally owned exterior contractor serving Lower Bucks County,
            Philadelphia and South Jersey since 2021.
          </p>
          <div style={{ marginTop: "18px" }}>
            <a
              href="tel:2155550142"
              style={{
                fontFamily: "'Barlow Condensed',sans-serif",
                fontWeight: 700,
                fontSize: "22px",
                color: "#fff",
                textDecoration: "none",
              }}
            >
              (215) 555-0142
            </a>
          </div>
          <div style={{ fontSize: "14px", color: "#8ea0b4", marginTop: "4px" }}>
            hello@aviexteriors.com
          </div>
        </div>

        <div>
          <h4 style={heading}>Services</h4>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "11px" }}
          >
            <Link href="/decks" style={colLink}>
              Decks &amp; Outdoor Living
            </Link>
            <Link href="/fencing" style={colLink}>
              Fencing
            </Link>
            <Link href="/siding" style={colLink}>
              Siding &amp; Exteriors
            </Link>
            <Link href="/windows" style={colLink}>
              Windows &amp; Doors
            </Link>
            <a href="#estimate" style={colLink}>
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
              Bucks County
            </Link>
            <Link href="/#service-area" style={colLink}>
              Northeast Philadelphia
            </Link>
            <Link href="/#service-area" style={colLink}>
              South Jersey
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
            <Link href="/#faq" style={colLink}>
              Financing
            </Link>
            <a href="#estimate" style={colLink}>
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
          © 2026 AVI Exteriors LLC · PA HIC #PA-148820 · Licensed &amp; Insured
        </span>
        <div style={{ display: "flex", gap: "24px" }}>
          <a href="#" style={legalLink}>
            Privacy Policy
          </a>
          <a href="#" style={legalLink}>
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
