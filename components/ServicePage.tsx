import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReviewsCarousel from "@/components/ReviewsCarousel";
import FaqAccordion from "@/components/FaqAccordion";
import ServiceEstimateForm from "@/components/ServiceEstimateForm";
import MapPlaceholder from "@/components/MapPlaceholder";
import PhotoPlaceholder, { STRIPES } from "@/components/PhotoPlaceholder";
import JsonLd from "@/components/JsonLd";
import { SERVICE_AREA_MAP_EMBED_SRC, type ServiceData } from "@/lib/services";

const eyebrow: React.CSSProperties = {
  fontFamily: "var(--font-barlow-condensed),sans-serif",
  fontWeight: 600,
  fontSize: "15px",
  letterSpacing: "0.18em",
  textTransform: "uppercase",
  color: "#EE6C12",
};

const h2Base: React.CSSProperties = {
  fontFamily: "var(--font-barlow-condensed),sans-serif",
  fontWeight: 700,
  fontSize: "46px",
  lineHeight: 1,
  color: "#15233a",
  marginTop: "8px",
};

function serviceJsonLd(d: ServiceData) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://aviexteriors.com/" },
          { "@type": "ListItem", position: 2, name: d.breadcrumbName, item: d.canonical },
        ],
      },
      {
        "@type": ["GeneralContractor", "HomeAndConstructionBusiness"],
        "@id": "https://aviexteriors.com/#business",
        name: "AVI Exteriors LLC",
        image: "https://aviexteriors.com/logo.png",
        telephone: "+1-215-555-0142",
        email: "aviexteriorsllc@gmail.com",
        priceRange: "$$",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Levittown",
          addressRegion: "PA",
          postalCode: "19054",
          addressCountry: "US",
        },
        areaServed: [
          "Levittown, PA",
          "Philadelphia, PA",
          "Trenton, NJ",
          "Doylestown, PA",
          "Norristown, PA",
          "Chester, PA",
          "Princeton, NJ",
          "Bensalem, PA",
          "King of Prussia, PA",
          "Cherry Hill, NJ",
          "Camden, NJ",
          "Hamilton, NJ",
          "Willingboro, NJ",
        ],
        aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "90" },
      },
      {
        "@type": "Service",
        serviceType: d.serviceType,
        provider: { "@id": "https://aviexteriors.com/#business" },
        areaServed: "Greater Philadelphia, Bucks County & Central NJ",
        description: d.serviceDescription,
      },
      {
        "@type": "FAQPage",
        mainEntity: d.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}

const AREA_PILLS = [
  "Levittown, PA",
  "Philadelphia",
  "Trenton, NJ",
  "Doylestown, PA",
  "Norristown, PA",
  "Princeton, NJ",
];

export default function ServicePage({ data: d }: { data: ServiceData }) {
  return (
    <>
      <JsonLd data={serviceJsonLd(d)} />
      <div
        style={{
          background: "#ffffff",
          color: "#15233a",
          fontFamily: "var(--font-barlow),sans-serif",
          width: "100%",
          minHeight: "100vh",
        }}
      >
        <Navbar activeNav={d.activeNav} variant="service" />

        {/* hero */}
        <section
          className="avi-hero-split"
          style={{
            display: "grid",
            gridTemplateColumns: "1.05fr 1fr",
            gap: 0,
            alignItems: "stretch",
            minHeight: "560px",
          }}
        >
          <div
            className="avi-pad"
            data-reveal-group
            style={{
              padding: "64px 64px 64px 56px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "9px",
                fontFamily: "var(--font-space-grotesk),monospace",
                fontSize: "13px",
                letterSpacing: "0.08em",
                color: "#868d9a",
                marginBottom: "26px",
              }}
            >
              <Link href="/" style={{ color: "#868d9a", textDecoration: "none" }}>
                Home
              </Link>
              <span>/</span>
              <span style={{ color: "#15497E" }}>{d.breadcrumbLabel}</span>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "9px",
                marginBottom: "20px",
              }}
            >
              <span style={{ width: "28px", height: "3px", background: "#EE6C12" }} />
              <span
                style={{
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 600,
                  fontSize: "15px",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#15497E",
                }}
              >
                {d.serviceEyebrow}
              </span>
            </div>
            <h1
              className="avi-hero-h1"
              style={{
                fontFamily: "var(--font-barlow-condensed),sans-serif",
                fontWeight: 700,
                fontSize: "70px",
                lineHeight: 0.98,
                letterSpacing: "-0.01em",
                color: "#15233a",
              }}
            >
              {d.heroTitle}
            </h1>
            <p
              style={{
                fontSize: "20px",
                lineHeight: 1.55,
                color: "#4a5566",
                marginTop: "22px",
                maxWidth: "500px",
              }}
            >
              {d.heroSubhead}
            </p>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
                marginTop: "34px",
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
                  padding: "16px 30px",
                  borderRadius: "4px",
                  textDecoration: "none",
                }}
              >
                {d.heroCtaPrimary}
              </a>
              <a
                href="#projects"
                style={{
                  border: "2px solid #15497E",
                  color: "#15497E",
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 700,
                  fontSize: "18px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "14px 28px",
                  borderRadius: "4px",
                  textDecoration: "none",
                }}
              >
                {d.heroCtaSecondary}
              </a>
            </div>
            <div style={{ display: "flex", gap: "28px", marginTop: "40px", flexWrap: "wrap" }}>
              {d.heroBadges.map((b) => (
                <span key={b} style={{ fontSize: "15px", color: "#5a6473", fontWeight: 500 }}>
                  ★ {b}
                </span>
              ))}
            </div>
          </div>

          {/* hero photo */}
          <div
            className="avi-hero-photo"
            style={{
              background: "#15233a",
              position: "relative",
              overflow: "hidden",
              backgroundImage: STRIPES.darkHero,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "40px",
              minHeight: "560px",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-space-grotesk),monospace",
                fontSize: "13px",
                letterSpacing: "0.1em",
                color: "rgba(255,255,255,0.5)",
                textTransform: "uppercase",
                border: "1px dashed rgba(255,255,255,0.28)",
                padding: "8px 14px",
                borderRadius: "3px",
              }}
            >
              {d.heroPhotoLabel}
            </span>
            <div
              style={{
                position: "absolute",
                top: "28px",
                right: "28px",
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
            <div
              data-reveal
              style={{
                position: "absolute",
                left: "32px",
                bottom: "32px",
                background: "#fff",
                borderRadius: "10px",
                padding: "18px 22px",
                boxShadow: "0 20px 44px rgba(0,0,0,0.32)",
                display: "flex",
                alignItems: "center",
                gap: "18px",
              }}
            >
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    fontFamily: "var(--font-barlow-condensed),sans-serif",
                    fontWeight: 700,
                    fontSize: "34px",
                    color: "#15233a",
                    lineHeight: 1,
                  }}
                >
                  {d.heroStat.num}
                </div>
                <div
                  style={{
                    color: "#EE6C12",
                    fontSize: "13px",
                    letterSpacing: "0.5px",
                    marginTop: "2px",
                    fontWeight: 600,
                  }}
                >
                  {d.heroStat.numLabel}
                </div>
              </div>
              <div style={{ width: "1px", height: "42px", background: "#e0e4ea" }} />
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-barlow-condensed),sans-serif",
                    fontWeight: 700,
                    fontSize: "20px",
                    color: "#15233a",
                    lineHeight: 1.1,
                  }}
                >
                  {d.heroStat.sub}
                </div>
                <div style={{ fontSize: "13px", color: "#5a6473", marginTop: "3px" }}>
                  {d.heroStat.subLabel}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* featured projects */}
        <section
          id="projects"
          className="avi-pad"
          style={{ padding: "74px 56px", background: "#ffffff", borderTop: "1px solid #e0e4ea" }}
        >
          <div
            data-reveal
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: "38px",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div>
              <span style={eyebrow}>{d.projectsEyebrow}</span>
              <h2 className="avi-h2" style={h2Base}>{d.projectsTitle}</h2>
            </div>
            <p
              style={{
                maxWidth: "360px",
                fontSize: "16px",
                color: "#5a6473",
                lineHeight: 1.5,
              }}
            >
              {d.projectsIntro}
            </p>
          </div>
          <div
            className="avi-projects-3"
            data-reveal-group
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "24px",
            }}
          >
            {d.projects.map((p, i) => (
              <Link
                key={p.title}
                href={p.slug ? `/${d.slug}/projects/${p.slug}` : "#projects"}
                className="project-card"
                style={{
                  textDecoration: "none",
                  display: "block",
                  border: "1px solid #e0e4ea",
                  borderRadius: "6px",
                  overflow: "hidden",
                  background: "#fff",
                  transition: "all .18s",
                }}
              >
                <PhotoPlaceholder
                  bg={STRIPES.project}
                  label="project photo"
                  style={{
                    height: "200px",
                    borderBottom: `3px solid ${i % 2 === 0 ? "#15497E" : "#EE6C12"}`,
                  }}
                >
                  <span
                    style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      background: "#15233a",
                      color: "#fff",
                      fontFamily: "var(--font-space-grotesk),monospace",
                      fontSize: "11px",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      padding: "5px 10px",
                      borderRadius: "100px",
                    }}
                  >
                    {p.location}
                  </span>
                </PhotoPlaceholder>
                <div style={{ padding: "22px" }}>
                  <h3
                    style={{
                      fontFamily: "var(--font-barlow-condensed),sans-serif",
                      fontWeight: 700,
                      fontSize: "23px",
                      color: "#15233a",
                      lineHeight: 1.05,
                    }}
                  >
                    {p.title}
                  </h3>
                  <div
                    style={{
                      display: "flex",
                      gap: "8px",
                      marginTop: "12px",
                      flexWrap: "wrap",
                    }}
                  >
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: "12px",
                          color: "#5a6473",
                          background: "#ebedf2",
                          padding: "4px 10px",
                          borderRadius: "100px",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span
                    style={{
                      display: "inline-block",
                      marginTop: "16px",
                      fontFamily: "var(--font-barlow-condensed),sans-serif",
                      fontWeight: 700,
                      fontSize: "15px",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                      color: "#EE6C12",
                    }}
                  >
                    Read project →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* gallery cta */}
          <div
            data-reveal
            className="avi-gallery-cta"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "20px",
              marginTop: "40px",
              padding: "28px 32px",
              background: "#f5f7fa",
              border: "1px solid #e0e4ea",
              borderRadius: "8px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <span style={{ flex: "none", width: "28px", height: "3px", background: "#EE6C12" }} />
              <p
                style={{
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 700,
                  fontSize: "26px",
                  color: "#15233a",
                  lineHeight: 1.1,
                  margin: 0,
                }}
              >
                {d.galleryCtaText}
              </p>
            </div>
            <a
              href="#estimate"
              style={{
                flex: "none",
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
                whiteSpace: "nowrap",
              }}
            >
              {d.heroCtaPrimary}
            </a>
          </div>
        </section>

        {/* why AVI */}
        <section className="avi-pad" style={{ padding: "72px 56px", background: "#ffffff", borderTop: "1px solid #e0e4ea" }}>
          <div
            data-reveal
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: "42px",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "9px",
                  marginBottom: "14px",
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
                  {d.whyEyebrow}
                </span>
              </div>
              <h2 className="avi-h2" style={{ ...h2Base, marginTop: 0, maxWidth: "560px" }}>
                {d.whyTitle}
              </h2>
            </div>
            <p
              style={{
                maxWidth: "310px",
                fontSize: "16px",
                color: "#5a6473",
                lineHeight: 1.55,
                borderLeft: "3px solid #EE6C12",
                paddingLeft: "18px",
              }}
            >
              {d.whyNote}
            </p>
          </div>
          <div
            className="avi-grid-4"
            data-reveal-group
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4,1fr)",
              gap: "18px",
            }}
          >
            {d.whyCards.map((c, i) => {
              const last = i === d.whyCards.length - 1;
              return (
                <div
                  key={c.title}
                  className="why-card"
                  style={{
                    background: "#fff",
                    border: "1px solid #e0e4ea",
                    borderRadius: "8px",
                    padding: "26px 24px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", marginBottom: "20px" }}>
                    <div
                      style={{
                        flex: "none",
                        width: "50px",
                        height: "50px",
                        borderRadius: "50%",
                        background: last ? "#EE6C12" : "#15233a",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: "var(--font-barlow-condensed),sans-serif",
                        fontWeight: 700,
                        fontSize: "21px",
                        color: "#fff",
                        boxShadow: last ? "0 8px 22px rgba(238,108,18,0.32)" : undefined,
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </div>
                    <div
                      style={{
                        flex: 1,
                        height: "2px",
                        background:
                          "linear-gradient(90deg,rgba(238,108,18,0.8),rgba(238,108,18,0.1))",
                      }}
                    />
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
                    {c.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "15px",
                      color: "#5a6473",
                      lineHeight: 1.55,
                      marginTop: "9px",
                    }}
                  >
                    {c.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* service area map */}
        <section
          className="avi-pad"
          style={{ padding: "78px 56px", background: "#ffffff", borderTop: "1px solid #e0e4ea" }}
        >
          <div
            className="avi-grid-2-uneven"
            data-reveal-group
            style={{
              display: "grid",
              gridTemplateColumns: "0.8fr 1.2fr",
              gap: "56px",
              alignItems: "start",
            }}
          >
            <div>
              <span style={eyebrow}>Where we work</span>
              <h2 className="avi-h2" style={h2Base}>
                Greater Philadelphia, Bucks County &amp; Central NJ.
              </h2>
              <p
                style={{
                  fontSize: "17px",
                  color: "#5a6473",
                  lineHeight: 1.6,
                  marginTop: "16px",
                  maxWidth: "380px",
                }}
              >
                Based in Levittown — we&apos;re usually on-site within 48 hours for a
                free estimate anywhere in our service area.
              </p>
              <div
                className="avi-grid-2"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "10px",
                  marginTop: "28px",
                }}
              >
                {AREA_PILLS.map((p) => (
                  <div
                    key={p}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      padding: "13px 16px",
                      background: "#fff",
                      border: "1px solid #e0e4ea",
                      borderRadius: "6px",
                    }}
                  >
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "100px",
                        background: "#EE6C12",
                        flex: "none",
                      }}
                    />
                    <span
                      style={{
                        fontFamily: "var(--font-barlow-condensed),sans-serif",
                        fontWeight: 600,
                        fontSize: "17px",
                        color: "#15233a",
                      }}
                    >
                      {p}
                    </span>
                  </div>
                ))}
              </div>
              <a
                href="#estimate"
                style={{
                  display: "inline-block",
                  marginTop: "30px",
                  background: "#EE6C12",
                  color: "#fff",
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 700,
                  fontSize: "18px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "16px 30px",
                  borderRadius: "4px",
                  textDecoration: "none",
                }}
              >
                {d.heroCtaPrimary}
              </a>
            </div>
            <MapPlaceholder variant="service" embedSrc={SERVICE_AREA_MAP_EMBED_SRC} />
          </div>
        </section>

        {/* what we build / install */}
        <section className="avi-pad" style={{ padding: "78px 56px 60px", background: "#ffffff", borderTop: "1px solid #e0e4ea" }}>
          <div
            data-reveal
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: "42px",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div>
              <span style={eyebrow}>{d.buildEyebrow}</span>
              <h2 className="avi-h2" style={h2Base}>{d.buildTitle}</h2>
            </div>
            <p style={{ maxWidth: "340px", fontSize: "16px", color: "#5a6473", lineHeight: 1.5 }}>
              {d.buildIntro}
            </p>
          </div>
          <div data-reveal-group style={{ borderTop: "2px solid #15233a", marginTop: "8px" }}>
            {d.buildRows.map((row, i) => {
              const dark = i === 0;
              return (
                <Link
                  key={row.title}
                  href={row.href ?? "#"}
                  className={`avi-build-row ${dark ? "build-row-dark" : "build-row-light"}`}
                  style={{
                    textDecoration: "none",
                    display: "grid",
                    gridTemplateColumns: "52px 1fr 1.2fr auto",
                    gap: "32px",
                    alignItems: "center",
                    padding: "30px 24px",
                    borderBottom: dark
                      ? "1px solid rgba(255,255,255,0.08)"
                      : "1px solid #e0e4ea",
                    background: dark ? "#15233a" : undefined,
                    transition: "background .2s",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--font-space-grotesk),monospace",
                      fontSize: "13px",
                      color: "#EE6C12",
                      letterSpacing: "0.08em",
                      fontWeight: 600,
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {row.badge ? (
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "14px",
                        flexWrap: "wrap",
                      }}
                    >
                      <h3
                        style={{
                          fontFamily: "var(--font-barlow-condensed),sans-serif",
                          fontWeight: 700,
                          fontSize: "32px",
                          color: "#fff",
                          lineHeight: 1,
                        }}
                      >
                        {row.title}
                      </h3>
                      <span
                        style={{
                          fontFamily: "var(--font-space-grotesk),monospace",
                          fontSize: "11px",
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "#EE6C12",
                          background: "rgba(238,108,18,0.15)",
                          padding: "3px 10px",
                          borderRadius: "100px",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {row.badge}
                      </span>
                    </div>
                  ) : (
                    <h3
                      style={{
                        fontFamily: "var(--font-barlow-condensed),sans-serif",
                        fontWeight: 700,
                        fontSize: "28px",
                        color: "#15233a",
                        lineHeight: 1,
                      }}
                    >
                      {row.title}
                    </h3>
                  )}
                  <p
                    style={{
                      fontSize: "15px",
                      color: dark ? "#b0c2d6" : "#4a5566",
                      lineHeight: 1.6,
                    }}
                  >
                    {row.body}
                  </p>
                  <span
                    style={{
                      fontFamily: "var(--font-barlow-condensed),sans-serif",
                      fontWeight: 700,
                      fontSize: "14px",
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                      color: "#EE6C12",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Learn more →
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* process */}
        <section
          className="avi-pad"
          style={{
            position: "relative",
            padding: "84px 56px",
            background: "#15233a",
            overflow: "hidden",
            borderTop: "1px solid #e0e4ea",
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
            style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "5px", background: "#EE6C12" }}
          />
          <div style={{ position: "relative", zIndex: 2 }}>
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
              data-reveal
              style={{
                fontFamily: "var(--font-barlow-condensed),sans-serif",
                fontWeight: 700,
                fontSize: "50px",
                lineHeight: 1,
                color: "#fff",
                maxWidth: "680px",
                marginBottom: "52px",
              }}
            >
              {d.processTitle}
            </h2>
            <div
              className="avi-grid-5"
              data-reveal-group
              style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 0 }}
            >
              {d.processSteps.map((s, i) => {
                const last = i === d.processSteps.length - 1;
                return (
                  <div
                    key={s.title}
                    className="avi-process-step"
                    style={last ? {} : i === 0 ? { paddingRight: "26px" } : { padding: "0 26px" }}
                  >
                    <div style={{ display: "flex", alignItems: "center", marginBottom: "22px" }}>
                      <div
                        style={{
                          flex: "none",
                          width: "56px",
                          height: "56px",
                          borderRadius: "50%",
                          background: last ? "#EE6C12" : "#1c3052",
                          border: last ? undefined : "1px solid rgba(255,255,255,0.16)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontFamily: "var(--font-barlow-condensed),sans-serif",
                          fontWeight: 700,
                          fontSize: "24px",
                          color: "#fff",
                          boxShadow: last ? "0 8px 22px rgba(238,108,18,0.4)" : undefined,
                        }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <div
                        style={{
                          flex: 1,
                          height: "2px",
                          background:
                            "linear-gradient(90deg,rgba(238,108,18,0.85),rgba(238,108,18,0.18))",
                        }}
                      />
                      {last && (
                        <span
                          style={{
                            fontFamily: "var(--font-barlow-condensed),sans-serif",
                            fontWeight: 700,
                            fontSize: "14px",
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
                        fontSize: "22px",
                        color: "#fff",
                      }}
                    >
                      {s.title}
                    </h3>
                    <p
                      style={{
                        fontSize: "14px",
                        color: "#9fb0c4",
                        lineHeight: 1.55,
                        marginTop: "7px",
                      }}
                    >
                      {s.body}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* stats */}
        <section
          className="avi-pad"
          style={{
            position: "relative",
            background: "#15233a",
            padding: "44px 56px",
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
            style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "5px", background: "#EE6C12" }}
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
            {d.stats.map((s, i) => (
              <div
                key={s.label}
                style={{
                  padding: "0 30px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "7px",
                  borderLeft: i === 0 ? undefined : "1px solid rgba(255,255,255,0.12)",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-barlow-condensed),sans-serif",
                    fontWeight: 700,
                    fontSize: "46px",
                    color: "#EE6C12",
                    lineHeight: 0.9,
                  }}
                >
                  {s.value}
                </span>
                <span style={{ fontSize: "15px", color: "#9fb0c4", fontWeight: 500 }}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          <div
            className="avi-stats-cta"
            data-reveal
            style={{
              position: "relative",
              zIndex: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "20px",
              marginTop: "40px",
              paddingTop: "34px",
              borderTop: "1px solid rgba(255,255,255,0.12)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
              <span style={{ flex: "none", width: "28px", height: "3px", background: "#EE6C12" }} />
              <h2
                className="avi-h2"
                style={{
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 700,
                  fontSize: "30px",
                  lineHeight: 1.05,
                  color: "#fff",
                  margin: 0,
                }}
              >
                Ready to start your project?
              </h2>
            </div>
            <div
              className="avi-stats-cta-actions"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "22px",
                flexWrap: "wrap",
              }}
            >
              <a
                href="tel:2155550142"
                style={{
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 700,
                  fontSize: "20px",
                  color: "#fff",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                (215) 555-0142
              </a>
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
                {d.heroCtaPrimary}
              </a>
            </div>
          </div>
        </section>

        {/* reviews */}
        <section
          className="avi-pad"
          data-reveal
          style={{
            padding: "72px 56px",
            background: "#ffffff",
            borderTop: "1px solid #e0e4ea",
            overflow: "hidden",
          }}
        >
          <ReviewsCarousel
            badge={d.reviewsBadge}
            heading={d.reviewsTitle}
            subhead={d.reviewsSubhead}
            testimonials={d.testimonials}
            cardFontSize={20}
            rightMinHeight={400}
            ctaHref="#estimate"
            ctaLabel={d.heroCtaPrimary}
          />
        </section>

        {/* faq */}
        <section
          className="avi-pad"
          style={{ padding: "74px 56px", background: "#ffffff", borderTop: "1px solid #e0e4ea" }}
        >
          <div
            className="avi-grid-2-uneven"
            data-reveal-group
            style={{
              display: "grid",
              gridTemplateColumns: "0.8fr 1.2fr",
              gap: "54px",
              alignItems: "start",
            }}
          >
            <div>
              <span style={eyebrow}>{d.faqEyebrow}</span>
              <h2 className="avi-h2" style={{ ...h2Base, fontSize: "44px" }}>
                Good questions, answered.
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
                {d.faqIntroPrefix} Talk to a real person — no call center, no
                pressure.
              </p>
              <a
                href="tel:2155550142"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "9px",
                  marginTop: "22px",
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
                Call (215) 555-0142
              </a>
            </div>
            <FaqAccordion faqs={d.faqs} />
          </div>
        </section>

        {/* estimate */}
        <section
          id="estimate"
          className="avi-pad"
          style={{ padding: "78px 56px", background: "#15233a" }}
        >
          <div data-reveal>
            <ServiceEstimateForm
              title={d.formTitle}
              subhead={d.formSubhead}
              selectLabel={d.formSelectLabel}
              selectOptions={d.formSelectOptions}
              textareaPlaceholder={d.formTextareaPlaceholder}
            />
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}
