import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd from "@/components/JsonLd";
import type { SubService } from "@/lib/subservices";

/** Each sub-service falls back to its parent hub's hero photo, so we never need
 *  a bespoke (and possibly missing) image per SEO page. */
const HUB_HERO: Record<SubService["hub"], string> = {
  decks: "/deck/deck hero.webp",
  siding: "/siding/siding hero.webp",
  windows: "/windows/windows hero.webp",
};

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

function subServiceJsonLd(d: SubService) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://aviexteriors.com/" },
          { "@type": "ListItem", position: 2, name: d.hubLabel, item: `https://aviexteriors.com${d.hubHref}` },
          { "@type": "ListItem", position: 3, name: d.breadcrumbName, item: d.canonical },
        ],
      },
      {
        "@type": ["GeneralContractor", "HomeAndConstructionBusiness"],
        "@id": "https://aviexteriors.com/#business",
        name: "AVI Exteriors LLC",
        image: "https://aviexteriors.com/logo.png",
        telephone: "+1-802-321-3332",
        email: "info@aviexteriors.com",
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

export default function SubServicePage({ data: d }: { data: SubService }) {
  return (
    <>
      <JsonLd data={subServiceJsonLd(d)} />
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

        <main>
        {/* hero */}
        <section
          className="avi-hero-split"
          style={{
            display: "grid",
            gridTemplateColumns: "1.05fr 1fr",
            gap: 0,
            alignItems: "stretch",
            minHeight: "520px",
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
                flexWrap: "wrap",
              }}
            >
              <Link href="/" style={{ color: "#868d9a", textDecoration: "none" }}>
                Home
              </Link>
              <span>/</span>
              <Link href={d.hubHref} style={{ color: "#868d9a", textDecoration: "none" }}>
                {d.hubLabel}
              </Link>
              <span>/</span>
              <span style={{ color: "#15497E" }}>{d.breadcrumbName}</span>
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
                {d.eyebrow}
              </span>
            </div>
            <h1
              className="avi-hero-h1"
              style={{
                fontFamily: "var(--font-barlow-condensed),sans-serif",
                fontWeight: 700,
                fontSize: "64px",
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
                maxWidth: "520px",
              }}
            >
              {d.heroSubhead}
            </p>
            <div
              className="avi-hero-cta"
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
                Get a Free Inspection
              </a>
              <Link
                href={d.hubHref}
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
                All Deck Services
              </Link>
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
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "40px",
              minHeight: "520px",
            }}
          >
            <Image
              src={HUB_HERO[d.hub]}
              alt={d.heroPhotoLabel}
              fill
              priority
              quality={88}
              sizes="(max-width: 980px) 100vw, 50vw"
              style={{ objectFit: "cover" }}
            />
            {/* darkening overlay so the badge + stat card stay readable */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg,rgba(11,18,30,0.30) 0%,rgba(11,18,30,0.22) 45%,rgba(11,18,30,0.55) 100%)",
              }}
            />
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
              Free inspection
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

        {/* overview prose */}
        <section className="avi-pad" style={{ padding: "78px 56px", background: "#ffffff" }}>
          <div
            className="avi-grid-2-uneven"
            data-reveal-group
            style={{
              display: "grid",
              gridTemplateColumns: "0.85fr 1.15fr",
              gap: "56px",
              alignItems: "stretch",
            }}
          >
            {/* anchor card — dark, mirrors the landing "Why AVI" block */}
            <div
              style={{
                position: "relative",
                background: "#15233a",
                borderRadius: "12px",
                padding: "44px 40px",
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
                    gap: "10px",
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
                    {d.overviewEyebrow}
                  </span>
                </div>
                <h2
                  className="avi-h2"
                  style={{
                    fontFamily: "var(--font-barlow-condensed),sans-serif",
                    fontWeight: 700,
                    fontSize: "42px",
                    lineHeight: 0.98,
                    color: "#fff",
                    maxWidth: "420px",
                  }}
                >
                  {d.overviewTitle}
                </h2>
                <ul
                  style={{
                    listStyle: "none",
                    margin: "30px 0 0",
                    padding: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "14px",
                  }}
                >
                  {d.heroBadges.map((b, i) => (
                    <li
                      key={b}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        paddingBottom: i === d.heroBadges.length - 1 ? 0 : "14px",
                        borderBottom:
                          i === d.heroBadges.length - 1
                            ? undefined
                            : "1px solid rgba(255,255,255,0.1)",
                        fontFamily: "var(--font-barlow-condensed),sans-serif",
                        fontWeight: 600,
                        fontSize: "18px",
                        color: "#fff",
                      }}
                    >
                      <span
                        style={{
                          flex: "none",
                          width: "24px",
                          height: "24px",
                          borderRadius: "50%",
                          background: "#EE6C12",
                          color: "#fff",
                          fontSize: "12px",
                          fontWeight: 700,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        ✓
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div
              className="avi-overview-prose"
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: "18px",
              }}
            >
              {d.overviewParagraphs.map((p, i) => (
                <p
                  key={i}
                  style={{
                    fontSize: "17px",
                    lineHeight: 1.7,
                    color: "#4a5566",
                  }}
                >
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* what's included */}
        <section
          className="avi-pad"
          style={{ padding: "74px 56px", background: "#ffffff" }}
        >
          <div
            data-reveal
            style={{
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              marginBottom: "40px",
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
                  {d.includesEyebrow}
                </span>
              </div>
              <h2 className="avi-h2" style={{ ...h2Base, marginTop: 0, maxWidth: "560px" }}>
                {d.includesTitle}
              </h2>
            </div>
            <p style={{ maxWidth: "340px", fontSize: "16px", color: "#5a6473", lineHeight: 1.5 }}>
              {d.includesIntro}
            </p>
          </div>
          <div
            className="avi-grid-4"
            data-reveal-group
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3,1fr)",
              gap: "18px",
            }}
          >
            {d.includes.map((c, i) => {
              const last = i === d.includes.length - 1;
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
          <div style={{ display: "flex", justifyContent: "center", marginTop: "44px" }}>
            <a
              href="#estimate"
              style={{
                display: "inline-block",
                background: "#EE6C12",
                color: "#fff",
                fontFamily: "var(--font-barlow-condensed),sans-serif",
                fontWeight: 700,
                fontSize: "18px",
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                padding: "16px 32px",
                borderRadius: "4px",
                textDecoration: "none",
              }}
            >
              Book a Free Deck Inspection
            </a>
          </div>
        </section>

        {/* process */}
        <section
          className="avi-pad avi-process-section"
          style={{
            position: "relative",
            padding: "84px 56px",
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

        {/* faq */}
        <section
          className="avi-pad"
          style={{ padding: "74px 56px", background: "#ffffff" }}
        >
          <div
            className="avi-grid-2-uneven avi-sub-faq-grid"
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
                {d.faqTitle ?? "Good questions, answered."}
              </h2>
              <p
                style={{
                  fontSize: "16px",
                  color: "#5a6473",
                  lineHeight: 1.55,
                  marginTop: "14px",
                }}
              >
                {d.faqIntroPrefix} Call us at{" "}
                <a
                  href="tel:8023213332"
                  style={{ color: "#15497E", fontWeight: 600, textDecoration: "none" }}
                >
                  (802) 321-3332
                </a>{" "}
                — happy to talk it through.
              </p>
            </div>
            <FaqAccordion faqs={d.faqs} />
          </div>
        </section>

        {/* related services */}
        <section className="avi-pad" style={{ padding: "60px 56px", background: "#ffffff" }}>
          <h2
            className="avi-h2"
            data-reveal
            style={{ ...h2Base, fontSize: "34px", marginTop: 0, marginBottom: "24px", textAlign: "center" }}
          >
            {d.relatedTitle}
          </h2>
          <div
            data-reveal-group
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              justifyContent: "center",
            }}
          >
            {d.related.map((r) => (
              <Link
                key={r.label}
                href={r.href}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "12px 20px",
                  border: "1px solid #e0e4ea",
                  borderRadius: "100px",
                  background: "#f1f3f6",
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 600,
                  fontSize: "17px",
                  color: "#15233a",
                  textDecoration: "none",
                }}
              >
                <span style={{ color: "#EE6C12" }}>→</span>
                {r.label}
              </Link>
            ))}
          </div>
        </section>

        {/* closing CTA */}
        <section
          id="estimate"
          className="avi-pad"
          style={{
            position: "relative",
            padding: "84px 56px",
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
            data-reveal-group
            style={{
              position: "relative",
              zIndex: 2,
              maxWidth: "720px",
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <span style={{ ...eyebrow, color: "#EE6C12" }}>Free estimate</span>
            <h2
              className="avi-h2"
              style={{
                fontFamily: "var(--font-barlow-condensed),sans-serif",
                fontWeight: 700,
                fontSize: "46px",
                lineHeight: 1.02,
                color: "#fff",
                marginTop: "10px",
              }}
            >
              {d.ctaTitle ?? "Ready to get started?"}
            </h2>
            <p
              style={{
                fontSize: "18px",
                color: "#aab4c2",
                lineHeight: 1.6,
                marginTop: "16px",
              }}
            >
              {d.ctaText ??
                "Tell us about your project and we'll schedule a free, no-pressure on-site visit and honest quote."}
            </p>
            <div
              className="avi-hero-cta"
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "16px",
                marginTop: "32px",
                flexWrap: "wrap",
              }}
            >
              <Link
                href={`${d.hubHref}#estimate`}
                style={{
                  background: "#EE6C12",
                  color: "#fff",
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 700,
                  fontSize: "18px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "16px 32px",
                  borderRadius: "4px",
                  textDecoration: "none",
                }}
              >
                Get My Free Estimate
              </Link>
              <a
                href="tel:8023213332"
                style={{
                  border: "2px solid rgba(255,255,255,0.5)",
                  color: "#fff",
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 700,
                  fontSize: "18px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "14px 30px",
                  borderRadius: "4px",
                  textDecoration: "none",
                }}
              >
                Call (802) 321-3332
              </a>
            </div>
            <p style={{ fontSize: "15px", color: "#8ea0b4", marginTop: "22px" }}>
              info@aviexteriors.com · Mon–Sat 8am–6pm
            </p>
          </div>
        </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
