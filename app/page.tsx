import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import FaqAccordion from "@/components/FaqAccordion";
import LandingEstimateForm from "@/components/LandingEstimateForm";
import MapPlaceholder from "@/components/MapPlaceholder";
import PhotoPlaceholder, { STRIPES } from "@/components/PhotoPlaceholder";
import JsonLd from "@/components/JsonLd";
import { landingTestimonials, landingFaqs, landingJsonLd } from "@/lib/landing";
import {
  SERVICE_AREA_MAP_EMBED_SRC,
  SERVICE_AREA_MAP_EMBED_SRC_MOBILE,
} from "@/lib/services";

export const metadata: Metadata = {
  title:
    "Decks, Siding, Fencing & Windows | AVI Exteriors — Levittown & Bucks County, PA",
  description:
    "AVI Exteriors LLC builds custom decks, fencing, energy-smart siding and replacement windows & doors for homeowners across Levittown, Bucks County, Philadelphia & South Jersey. Licensed, insured, written warranty. Free estimates.",
  keywords:
    "exterior contractor Levittown PA, deck builder Bucks County, fence installer, siding South Jersey, replacement windows, AVI Exteriors",
  alternates: { canonical: "https://aviexteriors.com/" },
  openGraph: {
    type: "website",
    title: "AVI Exteriors | Decks, Siding, Fencing & Windows",
    description:
      "Exteriors built to outlast the seasons. Decks, fencing, siding and windows across Lower Bucks & South Jersey. Free estimates.",
    images: ["/OG-image.jpg"],
  },
};

const eyebrow: React.CSSProperties = {
  fontFamily: "var(--font-barlow-condensed),sans-serif",
  fontWeight: 600,
  fontSize: "15px",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: "#EE6C12",
};

function BenefitCard({
  num,
  title,
  body,
}: {
  num: string;
  title: string;
  body: string;
}) {
  return (
    <div
      className="avi-hover-lift"
      style={{
        background: "#fff",
        border: "1px solid #e0e4ea",
        borderRadius: "8px",
        padding: "28px 26px",
      }}
    >
      <div
        style={{
          width: "46px",
          height: "46px",
          borderRadius: "8px",
          background: "#EE6C12",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--font-barlow-condensed),sans-serif",
          fontWeight: 700,
          fontSize: "22px",
          color: "#fff",
          marginBottom: "18px",
        }}
      >
        {num}
      </div>
      <h3
        style={{
          fontFamily: "var(--font-barlow-condensed),sans-serif",
          fontWeight: 700,
          fontSize: "24px",
          color: "#15233a",
          lineHeight: 1.05,
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: "15px",
          color: "#5a6473",
          lineHeight: 1.55,
          marginTop: "9px",
        }}
      >
        {body}
      </p>
    </div>
  );
}

function Bullet({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <li
      style={{
        fontSize: "13px",
        color: "#5a6473",
        display: "flex",
        alignItems: "center",
        gap: "8px",
      }}
    >
      <span
        style={{
          width: "16px",
          height: "16px",
          borderRadius: "50%",
          background: color,
          color: "#fff",
          fontSize: "9px",
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flex: "none",
        }}
      >
        ✓
      </span>
      {children}
    </li>
  );
}

function ServiceCard({
  num,
  badgeColor,
  borderTop,
  title,
  desc,
  bulletColor,
  bullets,
  href,
  linkLabel,
  photoLabel,
  image,
}: {
  num: string;
  badgeColor: string;
  borderTop: string;
  title: string;
  desc: string;
  bulletColor: string;
  bullets: string[];
  href: string;
  linkLabel: string;
  photoLabel: string;
  image?: string;
}) {
  const numBadge = (
    <span
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        zIndex: 2,
        background: badgeColor,
        color: "#fff",
        fontFamily: "var(--font-barlow-condensed),sans-serif",
        fontWeight: 700,
        fontSize: "19px",
        width: "44px",
        height: "44px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {num}
    </span>
  );
  return (
    <Link
      href={href}
      className="avi-service-card"
      style={{
        background: "#f8f9fc",
        display: "flex",
        flexDirection: "column",
        textDecoration: "none",
        color: "inherit",
      }}
    >
      {image ? (
        <div style={{ position: "relative", height: "190px", overflow: "hidden" }}>
          <Image
            src={image}
            alt={photoLabel}
            fill
            quality={82}
            sizes="(max-width: 980px) 100vw, 33vw"
            style={{ objectFit: "cover" }}
          />
          {numBadge}
        </div>
      ) : (
        <PhotoPlaceholder bg={STRIPES.card} label={photoLabel} style={{ height: "190px" }}>
          {numBadge}
        </PhotoPlaceholder>
      )}
      <div
        style={{
          padding: "26px 28px 30px",
          flex: 1,
          display: "flex",
          flexDirection: "column",
          borderTop: `4px solid ${borderTop}`,
        }}
      >
        <h3
          style={{
            fontFamily: "var(--font-barlow-condensed),sans-serif",
            fontWeight: 700,
            fontSize: "28px",
            color: "#15233a",
            margin: 0,
          }}
        >
          {title}
        </h3>
        <p
          style={{
            fontSize: "15px",
            color: "#5a6473",
            lineHeight: 1.6,
            marginTop: "10px",
            flex: 1,
          }}
        >
          {desc}
        </p>
        <ul
          style={{
            margin: "14px 0 0",
            padding: 0,
            listStyle: "none",
            display: "flex",
            flexDirection: "column",
            gap: "6px",
          }}
        >
          {bullets.map((b) => (
            <Bullet key={b} color={bulletColor}>
              {b}
            </Bullet>
          ))}
        </ul>
        <span
          className="avi-service-card-link"
          style={{
            marginTop: "22px",
            display: "inline-flex",
            alignItems: "center",
            gap: "7px",
            fontFamily: "var(--font-barlow-condensed),sans-serif",
            fontWeight: 700,
            fontSize: "15px",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            color: "#EE6C12",
            textDecoration: "none",
          }}
        >
          {linkLabel} →
        </span>
      </div>
    </Link>
  );
}

function ProcessStep({
  num,
  title,
  body,
  highlight,
}: {
  num: string;
  title: string;
  body: string;
  highlight?: boolean;
}) {
  return (
    <div
      className="avi-process-step"
      style={highlight ? {} : { paddingRight: "30px" }}
    >
      <div style={{ display: "flex", alignItems: "center", marginBottom: "24px" }}>
        <div
          style={{
            flex: "none",
            width: "62px",
            height: "62px",
            borderRadius: "50%",
            background: highlight ? "#EE6C12" : "#1c3052",
            border: highlight ? undefined : "1px solid rgba(255,255,255,0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-barlow-condensed),sans-serif",
            fontWeight: 700,
            fontSize: "28px",
            color: "#fff",
            boxShadow: highlight ? "0 8px 22px rgba(238,108,18,0.4)" : undefined,
          }}
        >
          {num}
        </div>
        <div
          style={{
            flex: 1,
            height: "2px",
            background:
              "linear-gradient(90deg,rgba(238,108,18,0.85),rgba(238,108,18,0.18))",
          }}
        />
        {highlight && (
          <span
            style={{
              fontFamily: "var(--font-barlow-condensed),sans-serif",
              fontWeight: 700,
              fontSize: "15px",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#EE6C12",
              marginLeft: "12px",
              whiteSpace: "nowrap",
            }}
          >
            Done ✓
          </span>
        )}
      </div>
      <h3
        style={{
          fontFamily: "var(--font-barlow-condensed),sans-serif",
          fontWeight: 700,
          fontSize: "25px",
          color: "#fff",
        }}
      >
        {title}
      </h3>
      <p
        style={{
          fontSize: "15px",
          color: "#9fb0c4",
          lineHeight: 1.6,
          marginTop: "8px",
        }}
      >
        {body}
      </p>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <span
      style={{
        fontFamily: "var(--font-barlow-condensed),sans-serif",
        fontWeight: 700,
        fontSize: "46px",
        color: "#EE6C12",
        lineHeight: 0.9,
      }}
    >
      {value}
      <span
        style={{
          display: "block",
          fontSize: "15px",
          color: "#9fb0c4",
          fontWeight: 500,
          lineHeight: 1.2,
          marginTop: "7px",
        }}
      >
        {label}
      </span>
    </span>
  );
}

function ProjectCaption({
  title,
  place,
  small,
}: {
  title: string;
  place: string;
  small?: boolean;
}) {
  return (
    <span
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 0,
        padding: small ? "12px 14px" : "18px 20px",
        background: "linear-gradient(transparent,rgba(21,35,58,0.82))",
        color: "#fff",
        fontFamily: "var(--font-barlow-condensed),sans-serif",
        fontWeight: 700,
        fontSize: small ? "16px" : "22px",
      }}
    >
      {title}
      <span
        style={{
          display: "block",
          fontWeight: 400,
          fontSize: small ? "12px" : "14px",
          fontFamily: "var(--font-barlow),sans-serif",
          color: "#cfd6df",
          marginTop: small ? undefined : "2px",
        }}
      >
        {place}
      </span>
    </span>
  );
}

const townPill: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 500,
  color: "#15233a",
  background: "#f5f3ef",
  border: "1px solid #e0e4ea",
  borderRadius: "100px",
  padding: "7px 15px",
};

const towns = [
  "Levittown",
  "Philadelphia",
  "Trenton, NJ",
  "Doylestown",
  "Norristown",
  "Chester",
  "Princeton, NJ",
  "Bensalem",
  "King of Prussia",
  "Cherry Hill, NJ",
  "Camden, NJ",
  "Hamilton, NJ",
  "Willingboro, NJ",
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={landingJsonLd} />
      <div
        style={{
          fontFamily: "var(--font-barlow),sans-serif",
          width: "100%",
          minHeight: "100vh",
          background: "#e5e8ee",
        }}
      >
        <div
          style={{
            background: "#ffffff",
            color: "#15233a",
            fontFamily: "var(--font-barlow),sans-serif",
          }}
        >
          <Navbar activeNav="home" variant="landing" />

          <main>
          {/* hero */}
          <section
            className="avi-pad"
            style={{
              position: "relative",
              padding: "56px 56px 0",
              background: "#ffffff",
            }}
          >
            <div
              className="avi-hero-box"
              style={{
                position: "relative",
                borderRadius: "16px",
                overflow: "hidden",
                minHeight: "620px",
                display: "flex",
                alignItems: "center",
                background: "#15233a",
              }}
            >
              <Image
                src="/main hero.webp"
                alt="finished home exterior — siding, windows and deck"
                fill
                priority
                quality={88}
                sizes="100vw"
                style={{ objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(90deg,rgba(11,18,30,0.95) 0%,rgba(11,18,30,0.85) 38%,rgba(11,18,30,0.50) 72%,rgba(11,18,30,0.34) 100%)",
                }}
              />

              {/* top badges */}
              <div
                className="avi-hero-badges"
                style={{
                  position: "absolute",
                  top: "32px",
                  left: "40px",
                  right: "40px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "12px",
                  zIndex: 3,
                }}
              >
                <div style={{ display: "inline-flex", alignItems: "center", gap: "9px" }}>
                  <span style={{ width: "28px", height: "3px", background: "#EE6C12" }} />
                  <span
                    style={{
                      fontFamily: "var(--font-barlow-condensed),sans-serif",
                      fontWeight: 600,
                      fontSize: "15px",
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: "#cfe0f4",
                    }}
                  >
                    Levittown · Philadelphia · Trenton
                  </span>
                </div>
                <div
                  style={{
                    background: "#EE6C12",
                    color: "#fff",
                    fontFamily: "var(--font-barlow-condensed),sans-serif",
                    fontWeight: 700,
                    fontSize: "14px",
                    letterSpacing: "0.07em",
                    textTransform: "uppercase",
                    padding: "9px 15px",
                    borderRadius: "4px",
                  }}
                >
                  Free estimates
                </div>
              </div>

              {/* hero content */}
              <div
                className="avi-hero-content"
                data-reveal-group
                style={{
                  position: "relative",
                  zIndex: 3,
                  padding: "56px 40px 40px",
                  maxWidth: "760px",
                }}
              >
                <h1
                  className="avi-hero-h1"
                  style={{
                    fontFamily: "var(--font-barlow-condensed),sans-serif",
                    fontWeight: 700,
                    fontSize: "88px",
                    lineHeight: 0.92,
                    letterSpacing: "-0.015em",
                    color: "#fff",
                    width: "min(1040px, 80vw)",
                  }}
                >
                  Decks, siding &amp; windows built to outlast the seasons in
                  Bucks County &amp; South Jersey.
                </h1>
                <p
                  style={{
                    fontSize: "21px",
                    lineHeight: 1.55,
                    color: "#c5d2e2",
                    marginTop: "26px",
                    maxWidth: "520px",
                  }}
                >
                  From custom decks and fencing to energy-smart siding, windows and
                  doors, AVI Exteriors gives Greater Philadelphia, Bucks County and
                  Central NJ homeowners craftsmanship that holds up year after year.
                </p>
                <div
                  className="avi-hero-cta"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    marginTop: "36px",
                    flexWrap: "wrap",
                  }}
                >
                  <a
                    href="#estimate"
                    style={{
                      background: "#EE6C12",
                      color: "#fff",
                      fontFamily: "var(--font-barlow-condensed),sans-serif",
                      fontWeight: 700,
                      fontSize: "18px",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      padding: "17px 32px",
                      borderRadius: "4px",
                      textDecoration: "none",
                    }}
                  >
                    Get a Free Estimate
                  </a>
                  <a
                    href="#projects"
                    style={{
                      border: "2px solid rgba(255,255,255,0.55)",
                      color: "#fff",
                      fontFamily: "var(--font-barlow-condensed),sans-serif",
                      fontWeight: 700,
                      fontSize: "18px",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      padding: "15px 28px",
                      borderRadius: "4px",
                      textDecoration: "none",
                    }}
                  >
                    View Our Work
                  </a>
                </div>
              </div>

              {/* rating card */}
              <div
                className="avi-hero-rating"
                data-reveal
                style={{
                  position: "absolute",
                  right: "40px",
                  bottom: "40px",
                  zIndex: 3,
                  background: "#fff",
                  borderRadius: "12px",
                  padding: "20px 24px",
                  boxShadow: "0 24px 50px rgba(0,0,0,0.4)",
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                }}
              >
                <div style={{ textAlign: "center" }}>
                  <div
                    style={{
                      fontFamily: "var(--font-barlow-condensed),sans-serif",
                      fontWeight: 700,
                      fontSize: "38px",
                      color: "#15233a",
                      lineHeight: 1,
                    }}
                  >
                    4.9
                  </div>
                  <div
                    style={{
                      color: "#EE6C12",
                      fontSize: "14px",
                      letterSpacing: "1px",
                      marginTop: "2px",
                    }}
                  >
                    ★★★★★
                  </div>
                </div>
                <div style={{ width: "1px", height: "46px", background: "#e0e4ea" }} />
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-barlow-condensed),sans-serif",
                      fontWeight: 700,
                      fontSize: "22px",
                      color: "#15233a",
                      lineHeight: 1.1,
                    }}
                  >
                    5+ years
                  </div>
                  <div style={{ fontSize: "14px", color: "#5a6473", marginTop: "3px" }}>
                    serving Bucks County
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* why AVI */}
          <section
            id="about"
            className="avi-pad"
            style={{ padding: "80px 56px", background: "#ffffff" }}
          >
            <div
              className="avi-grid-2-uneven"
              data-reveal-group
              style={{
                display: "grid",
                gridTemplateColumns: "0.92fr 1.08fr",
                gap: "36px",
                alignItems: "stretch",
              }}
            >
              {/* anchor card */}
              <div
                style={{
                  position: "relative",
                  background: "#15233a",
                  borderRadius: "12px",
                  padding: "48px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  overflow: "hidden",
                  minHeight: "380px",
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
                      Why AVI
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
                      maxWidth: "420px",
                    }}
                  >
                    Built by our crew. Backed in writing.
                  </h2>
                  <p
                    style={{
                      fontSize: "17px",
                      color: "#9fb0c4",
                      lineHeight: 1.6,
                      marginTop: "18px",
                      maxWidth: "420px",
                    }}
                  >
                    Locally owned and operated since 2021 — the same crew that quotes
                    your project is the one that builds it. No subcontractor guesswork,
                    no cut corners.
                  </p>
                </div>
                <div
                  style={{
                    position: "relative",
                    zIndex: 2,
                    display: "flex",
                    alignItems: "center",
                    gap: "18px",
                    flexWrap: "wrap",
                    marginTop: "34px",
                  }}
                >
                  <div
                    style={{
                      border: "1px solid rgba(255,255,255,0.2)",
                      borderRadius: "6px",
                      padding: "12px 16px",
                    }}
                  >
                    <div
                      style={{
                        fontFamily: "var(--font-space-grotesk),monospace",
                        fontSize: "12px",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "#9fb0c4",
                      }}
                    >
                      PA HIC
                    </div>
                    <div
                      style={{
                        fontFamily: "var(--font-barlow-condensed),sans-serif",
                        fontWeight: 700,
                        fontSize: "20px",
                        color: "#fff",
                        letterSpacing: "0.02em",
                      }}
                    >
                      #PA217739
                    </div>
                  </div>
                  <a
                    href="#estimate"
                    style={{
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
                    Get a Free Estimate
                  </a>
                </div>
              </div>

              {/* benefits 2x2 */}
              <div
                className="avi-grid-2"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "18px",
                }}
              >
                <BenefitCard
                  num="01"
                  title="Licensed & Insured"
                  body="Fully licensed and insured — every job pulled to permit and built to code."
                />
                <BenefitCard
                  num="02"
                  title="Workmanship Warranty"
                  body="We stand behind the quality of our work, alongside the manufacturer coverage on the products we install."
                />
                <BenefitCard
                  num="03"
                  title="Trusted Brand Materials"
                  body="We work with leading exterior brands like Trex, TimberTech, GAF, James Hardie and more."
                />
                <BenefitCard
                  num="04"
                  title="Honest, Upfront Pricing"
                  body="Clear, itemized quotes with no hidden fees or surprise change orders."
                />
              </div>
            </div>
          </section>

          {/* services */}
          <section
            id="services"
            className="avi-pad"
            style={{ padding: "78px 56px 90px", background: "#ffffff" }}
          >
            <div data-reveal style={{ marginBottom: "48px" }}>
              <span style={eyebrow}>What we do</span>
              <div
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                  marginTop: "8px",
                  flexWrap: "wrap",
                  gap: "16px",
                }}
              >
                <h2
                  className="avi-h2"
                  style={{
                    fontFamily: "var(--font-barlow-condensed),sans-serif",
                    fontWeight: 700,
                    fontSize: "52px",
                    lineHeight: 1,
                    color: "#15233a",
                    margin: 0,
                  }}
                >
                  Three services. One standard.
                </h2>
                <p
                  style={{
                    maxWidth: "360px",
                    fontSize: "16px",
                    color: "#5a6473",
                    lineHeight: 1.55,
                    margin: 0,
                  }}
                >
                  Every project is handled by our own crews — no subcontractor
                  guesswork, no cut corners.
                </p>
              </div>
            </div>

            {/* services grid — decks now covers fencing & outdoor living */}
            <div
              className="avi-projects-3"
              data-reveal-group
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: "3px",
                borderRadius: "8px",
                overflow: "hidden",
                border: "1px solid #dadee6",
              }}
            >
              <ServiceCard
                num="01"
                badgeColor="#EE6C12"
                borderTop="#15497E"
                title="Decks & Outdoor Living"
                desc="Composite and hardwood decks, pergolas and railings — plus wood, vinyl and aluminum fencing — engineered for PA seasons and built by our own crew."
                bulletColor="#15497E"
                bullets={[
                  "Trex, Azek & composite decks",
                  "Wood, vinyl & aluminum fencing",
                  "Pergolas, railings & gates",
                ]}
                href="/decks"
                linkLabel="Explore outdoor living"
                photoLabel="deck & fence photo"
                image="/deck/deck hero.webp"
              />
              <ServiceCard
                num="02"
                badgeColor="#15497E"
                borderTop="#EE6C12"
                title="Siding & Exteriors"
                desc="Vinyl, insulated and fiber-cement siding that lifts curb appeal and cuts energy bills — installed clean and square."
                bulletColor="#EE6C12"
                bullets={[
                  "Vinyl, insulated & fiber-cement",
                  "Soffit, fascia & trim",
                  "Energy-efficient options available",
                ]}
                href="/siding"
                linkLabel="Explore siding"
                photoLabel="siding photo"
                image="/siding/siding hero.webp"
              />
              <ServiceCard
                num="03"
                badgeColor="#EE6C12"
                borderTop="#15497E"
                title="Windows & Doors"
                desc="Energy-efficient vinyl windows and insulated entry doors — properly flashed, sealed and warrantied for decades."
                bulletColor="#15497E"
                bullets={[
                  "Energy Star certified vinyl windows",
                  "Entry, storm & patio doors",
                  "Clean install, same-day",
                ]}
                href="/windows"
                linkLabel="Explore windows & doors"
                photoLabel="windows & doors photo"
                image="/windows/windows hero.webp"
              />
            </div>
          </section>

          {/* process */}
          <section
            id="process"
            className="avi-pad avi-process-section"
            style={{
              position: "relative",
              padding: "88px 56px",
              background: "#15233a",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "linear-gradient(rgba(125,150,190,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(125,150,190,0.06) 1px,transparent 1px)",
                backgroundSize: "46px 46px",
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
                data-reveal
                style={{
                  display: "flex",
                  alignItems: "flex-end",
                  justifyContent: "space-between",
                  marginBottom: "60px",
                  flexWrap: "wrap",
                  gap: "20px",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "9px",
                      marginBottom: "16px",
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
                      How it works
                    </span>
                  </div>
                  <h2
                    className="avi-h2"
                    style={{
                      fontFamily: "var(--font-barlow-condensed),sans-serif",
                      fontWeight: 700,
                      fontSize: "52px",
                      lineHeight: 0.98,
                      color: "#fff",
                      maxWidth: "680px",
                    }}
                  >
                    Four steps. No surprises, start to finish.
                  </h2>
                </div>
                <p
                  style={{
                    fontSize: "16px",
                    color: "#9fb0c4",
                    lineHeight: 1.6,
                    maxWidth: "300px",
                    borderLeft: "2px solid #EE6C12",
                    paddingLeft: "18px",
                  }}
                >
                  You always know what happens next and what it costs — every project
                  follows the same proven path.
                </p>
              </div>

              <div
                className="avi-process"
                data-reveal-group
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4,1fr)",
                  gap: 0,
                }}
              >
                <ProcessStep
                  num="01"
                  title="Free Estimate"
                  body="We visit, measure and hand you a written quote — no obligation."
                />
                <ProcessStep
                  num="02"
                  title="Design & Permits"
                  body="Pick materials and colors. We handle engineering, permits and code — start to finish."
                />
                <ProcessStep
                  num="03"
                  title="Installation"
                  body="Our own crews build it — clean site, respectful of your home, daily progress updates."
                />
                <ProcessStep
                  num="04"
                  highlight
                  title="Walkthrough & Warranty"
                  body="Final inspection together, site left spotless, plus our workmanship warranty standing behind the quality of the job."
                />
              </div>
            </div>
          </section>

          {/* stats */}
          <section
            className="avi-pad avi-process-section"
            style={{
              position: "relative",
              background: "#15233a",
              padding: "46px 56px",
              overflow: "hidden",
              borderTop: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage:
                  "linear-gradient(rgba(125,150,190,0.06) 1px,transparent 1px),linear-gradient(90deg,rgba(125,150,190,0.06) 1px,transparent 1px)",
                backgroundSize: "46px 46px",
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
            <div
              className="avi-stats"
              data-reveal-group
              style={{
                position: "relative",
                zIndex: 2,
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 0,
              }}
            >
              <div style={{ padding: "0 30px" }}>
                <Stat value="5+" label="Years in business" />
              </div>
              <div style={{ padding: "0 30px", borderLeft: "1px solid rgba(255,255,255,0.12)" }}>
                <Stat value="1,200+" label="Projects completed" />
              </div>
              <div style={{ padding: "0 30px", borderLeft: "1px solid rgba(255,255,255,0.12)" }}>
                <Stat value="4.9★" label="Homeowner rating" />
              </div>
              <div style={{ padding: "0 30px", borderLeft: "1px solid rgba(255,255,255,0.12)" }}>
                <Stat value="12" label="Towns served" />
              </div>
            </div>

            <div
              className="avi-stats-cta"
              data-reveal
              style={{
                position: "relative",
                zIndex: 2,
                display: "flex",
                justifyContent: "center",
                marginTop: "40px",
                paddingTop: "34px",
                borderTop: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              <a
                href="#estimate"
                style={{
                  background: "#EE6C12",
                  color: "#fff",
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 700,
                  fontSize: "17px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "14px 26px",
                  borderRadius: "4px",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                Get a Free Estimate
              </a>
            </div>
          </section>

          {/* projects */}
          <section
            id="projects"
            className="avi-pad"
            style={{
              padding: "78px 56px",
              background: "#ffffff",
              borderTop: "1px solid #e0e4ea",
            }}
          >
            <div
              data-reveal
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                marginBottom: "36px",
                flexWrap: "wrap",
                gap: "16px",
              }}
            >
              <div>
                <span style={eyebrow}>Recent work</span>
                <h2
                  className="avi-h2"
                  style={{
                    fontFamily: "var(--font-barlow-condensed),sans-serif",
                    fontWeight: 700,
                    fontSize: "46px",
                    lineHeight: 1,
                    color: "#15233a",
                    marginTop: "8px",
                  }}
                >
                  Projects from around the neighborhood.
                </h2>
              </div>
              <a
                href="#projects"
                style={{
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 700,
                  fontSize: "16px",
                  letterSpacing: "0.05em",
                  textTransform: "uppercase",
                  color: "#15497E",
                  textDecoration: "none",
                  borderBottom: "2px solid #EE6C12",
                  paddingBottom: "4px",
                }}
              >
                View full gallery →
              </a>
            </div>
            <div
              className="avi-bento"
              data-reveal-group
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gridAutoRows: "232px",
                gap: "18px",
              }}
            >
              <Link
                href="/decks"
                className="avi-bento-tile avi-bento-feature"
                style={{ gridColumn: "span 1", gridRow: "span 2", display: "block", position: "relative", height: "100%" }}
              >
                <PhotoPlaceholder
                  bg={STRIPES.bento}
                  src="/deck/4 deck/1.webp"
                  alt="Ipe hardwood deck & glass railing — Langhorne, PA"
                  quality={90}
                  sizes="(max-width: 980px) 100vw, 420px"
                  style={{
                    borderRadius: "6px",
                    overflow: "hidden",
                    border: "1px solid #e0e4ea",
                    height: "100%",
                  }}
                >
                  <ProjectCaption title="Ipe deck & glass rail" place="Langhorne, PA" />
                </PhotoPlaceholder>
              </Link>
              <Link href="/decks" className="avi-bento-tile" style={{ display: "block", position: "relative", height: "100%" }}>
                <PhotoPlaceholder
                  bg={STRIPES.bento}
                  src="/deck/5 deck/1.webp"
                  alt="Cedar deck build & seal — Newtown, PA"
                  quality={90}
                  sizes="(max-width: 980px) 100vw, 280px"
                  style={{ borderRadius: "6px", overflow: "hidden", border: "1px solid #e0e4ea", height: "100%" }}
                >
                  <ProjectCaption small title="Cedar deck build & seal" place="Newtown, PA" />
                </PhotoPlaceholder>
              </Link>
              <Link href="/siding" className="avi-bento-tile" style={{ display: "block", position: "relative", height: "100%" }}>
                <PhotoPlaceholder
                  bg={STRIPES.bento}
                  src="/siding/4 siding/1.webp"
                  alt="Two-tone siding & stone accent — Langhorne, PA"
                  quality={90}
                  sizes="(max-width: 980px) 100vw, 280px"
                  style={{ borderRadius: "6px", overflow: "hidden", border: "1px solid #e0e4ea", height: "100%" }}
                >
                  <ProjectCaption small title="Two-tone siding & stone" place="Langhorne, PA" />
                </PhotoPlaceholder>
              </Link>
              <Link href="/windows" className="avi-bento-tile" style={{ display: "block", position: "relative", height: "100%" }}>
                <PhotoPlaceholder
                  bg={STRIPES.bento}
                  src="/windows/3 window/1.webp"
                  alt="Steel entry door & sidelights — Newtown, PA"
                  quality={90}
                  sizes="(max-width: 980px) 100vw, 280px"
                  style={{ borderRadius: "6px", overflow: "hidden", border: "1px solid #e0e4ea", height: "100%" }}
                >
                  <ProjectCaption small title="Steel entry door & sidelights" place="Newtown, PA" />
                </PhotoPlaceholder>
              </Link>
              <Link href="/siding" className="avi-bento-tile" style={{ display: "block", position: "relative", height: "100%" }}>
                <PhotoPlaceholder
                  bg={STRIPES.bento}
                  src="/siding/7 siding/1.webp"
                  alt="Insulated siding & trim — Newtown, PA"
                  quality={90}
                  sizes="(max-width: 980px) 100vw, 280px"
                  style={{ borderRadius: "6px", overflow: "hidden", border: "1px solid #e0e4ea", height: "100%" }}
                >
                  <ProjectCaption small title="Insulated siding & trim" place="Newtown, PA" />
                </PhotoPlaceholder>
              </Link>
            </div>
          </section>

          {/* reviews */}
          <section
            id="reviews"
            className="avi-pad"
            data-reveal
            style={{ padding: "84px 56px", background: "#ffffff", overflow: "hidden" }}
          >
            <ReviewsCarousel
              badge="4.9-Star Local Reviews"
              heading="Trusted across the Delaware Valley."
              subhead="Don't just take our word for it — homeowners across Lower Bucks and South Jersey trust AVI with their decks, fences, siding and windows."
              testimonials={landingTestimonials}
              cardFontSize={22}
              rightMinHeight={430}
              ctaHref="#estimate"
              ctaLabel="Get a Free Estimate"
            />
          </section>

          {/* service area */}
          <section
            id="service-area"
            className="avi-pad"
            style={{ padding: "78px 56px", background: "#ffffff" }}
          >
            <div
              className="avi-grid-2-uneven"
              data-reveal-group
              style={{
                display: "grid",
                gridTemplateColumns: "0.78fr 1.22fr",
                gap: "48px",
                alignItems: "stretch",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column" }}>
                <span style={eyebrow}>Service area</span>
                <h2
                  className="avi-h2"
                  style={{
                    fontFamily: "var(--font-barlow-condensed),sans-serif",
                    fontWeight: 700,
                    fontSize: "44px",
                    lineHeight: 1.02,
                    color: "#15233a",
                    marginTop: "8px",
                  }}
                >
                  Proudly serving Greater Philadelphia, Bucks County &amp; Central NJ.
                </h2>
                <p
                  style={{
                    fontSize: "17px",
                    color: "#5a6473",
                    lineHeight: 1.55,
                    marginTop: "14px",
                  }}
                >
                  Based in Levittown and on the road every day across the Delaware
                  Valley. If your town isn&apos;t listed, give us a call — chances are
                  we&apos;re already nearby.
                </p>

                <div
                  style={{
                    marginTop: "26px",
                    background: "#15233a",
                    borderRadius: "10px",
                    padding: "24px 26px",
                    color: "#fff",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span
                      style={{
                        width: "9px",
                        height: "9px",
                        borderRadius: "100px",
                        background: "#EE6C12",
                        display: "inline-block",
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-barlow-condensed),sans-serif",
                        fontWeight: 700,
                        fontSize: "14px",
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: "#aab4c2",
                      }}
                    >
                      Headquarters
                    </span>
                  </div>
                  <div
                    style={{
                      fontFamily: "var(--font-barlow-condensed),sans-serif",
                      fontWeight: 700,
                      fontSize: "28px",
                      lineHeight: 1.05,
                      marginTop: "10px",
                    }}
                  >
                    Levittown, PA
                  </div>
                  <a
                    href="tel:8023213332"
                    style={{
                      display: "inline-block",
                      fontFamily: "var(--font-barlow-condensed),sans-serif",
                      fontWeight: 700,
                      fontSize: "22px",
                      color: "#fff",
                      textDecoration: "none",
                      marginTop: "8px",
                    }}
                  >
                    (802) 321-3332
                  </a>
                  <div
                    style={{
                      display: "flex",
                      gap: "32px",
                      marginTop: "20px",
                      paddingTop: "18px",
                      borderTop: "1px solid rgba(255,255,255,0.12)",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-barlow-condensed),sans-serif",
                          fontWeight: 700,
                          fontSize: "30px",
                          lineHeight: 1,
                          color: "#EE6C12",
                        }}
                      >
                        25+
                      </div>
                      <div style={{ fontSize: "13px", color: "#aab4c2", marginTop: "4px" }}>
                        towns covered
                      </div>
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: "var(--font-barlow-condensed),sans-serif",
                          fontWeight: 700,
                          fontSize: "30px",
                          lineHeight: 1,
                          color: "#EE6C12",
                        }}
                      >
                        ~30<span style={{ fontSize: "16px" }}>mi</span>
                      </div>
                      <div style={{ fontSize: "13px", color: "#aab4c2", marginTop: "4px" }}>
                        radius from HQ
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    marginTop: "20px",
                  }}
                >
                  {towns.map((t) => (
                    <span key={t} style={townPill}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <MapPlaceholder
                variant="landing"
                embedSrc={SERVICE_AREA_MAP_EMBED_SRC}
                embedSrcMobile={SERVICE_AREA_MAP_EMBED_SRC_MOBILE}
              />
            </div>
          </section>

          {/* faq */}
          <section
            id="faq"
            className="avi-pad"
            style={{ padding: "74px 56px", background: "#ffffff" }}
          >
            <div
              className="avi-grid-2-uneven avi-faq-grid"
              data-reveal-group
              style={{
                display: "grid",
                gridTemplateColumns: "0.8fr 1.2fr",
                gap: "54px",
                alignItems: "start",
              }}
            >
              <div className="avi-faq-text">
                <span style={eyebrow}>Good to know</span>
                <h2
                  className="avi-h2"
                  style={{
                    fontFamily: "var(--font-barlow-condensed),sans-serif",
                    fontWeight: 700,
                    fontSize: "44px",
                    lineHeight: 1.02,
                    color: "#15233a",
                    marginTop: "8px",
                  }}
                >
                  Questions homeowners ask us.
                </h2>
                <p
                  style={{
                    fontSize: "16px",
                    color: "#5a6473",
                    lineHeight: 1.55,
                    marginTop: "14px",
                    maxWidth: "340px",
                  }}
                >
                  Still not sure about something? Call and talk to a real person — no
                  call center, no pressure.
                </p>
              </div>
              <FaqAccordion faqs={landingFaqs} />
              <div className="avi-faq-call">
                <a
                  href="tel:8023213332"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "9px",
                    background: "#15497E",
                    color: "#fff",
                    fontFamily: "var(--font-barlow-condensed),sans-serif",
                    fontWeight: 700,
                    fontSize: "17px",
                    letterSpacing: "0.05em",
                    textTransform: "uppercase",
                    padding: "14px 24px",
                    borderRadius: "4px",
                    textDecoration: "none",
                  }}
                >
                  Call (802) 321-3332
                </a>
              </div>
            </div>
          </section>

          {/* estimate */}
          <section
            id="estimate"
            className="avi-pad"
            data-reveal
            style={{ padding: "80px 56px", background: "#ffffff" }}
          >
            <LandingEstimateForm />
          </section>
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
}
