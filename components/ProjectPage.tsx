import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectGallery from "@/components/ProjectGallery";
import JsonLd from "@/components/JsonLd";
import type { ProjectData } from "@/lib/projects";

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

const proseTitle: React.CSSProperties = {
  fontFamily: "var(--font-barlow-condensed),sans-serif",
  fontWeight: 700,
  fontSize: "24px",
  color: "#15233a",
  lineHeight: 1.1,
};

const proseBody: React.CSSProperties = {
  fontSize: "17px",
  lineHeight: 1.7,
  color: "#4a5566",
  marginTop: "10px",
};

function projectJsonLd(d: ProjectData) {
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
          "Bristol, PA",
          "Fairless Hills, PA",
          "Yardley, PA",
          "Newtown, PA",
          "Langhorne, PA",
          "Bensalem, PA",
          "Philadelphia, PA",
        ],
      },
      {
        "@type": "Service",
        serviceType: d.serviceType,
        provider: { "@id": "https://aviexteriors.com/#business" },
        areaServed: "Levittown, Lower Bucks County & South Jersey",
        description: d.serviceDescription,
      },
    ],
  };
}

export default function ProjectPage({ data: d }: { data: ProjectData }) {
  return (
    <>
      <JsonLd data={projectJsonLd(d)} />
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
        {/* breadcrumb */}
        <nav
          className="avi-pad"
          aria-label="Breadcrumb"
          style={{ padding: "22px 56px 0", background: "#ffffff" }}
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
            <Link href={`${d.hubHref}#projects`} style={{ color: "#868d9a", textDecoration: "none" }}>
              Projects
            </Link>
            <span>/</span>
            <span style={{ color: "#15497E" }}>{d.location}</span>
          </div>
        </nav>

        {/* gallery + title/intro — side by side on large screens, stacked on small */}
        <section
          className="avi-pad avi-project-hero"
          data-reveal-group
          style={{ padding: "24px 56px 60px", background: "#ffffff" }}
        >
          <div className="avi-project-hero-grid">
            {/* gallery (first in DOM so it stays on top when stacked on mobile) */}
            <div data-reveal className="avi-project-hero-media" style={{ minWidth: 0 }}>
              <ProjectGallery images={d.gallery} fallbackLabel={d.heroPhotoLabel} />
            </div>

            {/* title + intro */}
            <div className="avi-project-hero-text" style={{ minWidth: 0 }}>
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
                fontFamily: "var(--font-barlow-condensed),sans-serif",
                fontWeight: 600,
                fontSize: "15px",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "#15497E",
              }}
            >
              {d.eyebrow} · {d.location}
            </span>
          </div>
          <h1
            className="avi-hero-h1"
            style={{
              fontFamily: "var(--font-barlow-condensed),sans-serif",
              fontWeight: 700,
              fontSize: "52px",
              lineHeight: 1,
              letterSpacing: "-0.01em",
              color: "#15233a",
              maxWidth: "640px",
            }}
          >
            {d.title}
          </h1>
          <p
            style={{
              fontSize: "19px",
              lineHeight: 1.6,
              color: "#4a5566",
              marginTop: "20px",
              maxWidth: "740px",
            }}
          >
            {d.heroSubhead}
          </p>
          <div style={{ display: "flex", gap: "8px", marginTop: "22px", flexWrap: "wrap" }}>
            {d.tags.map((t) => (
              <span
                key={t}
                style={{
                  fontSize: "13px",
                  color: "#15233a",
                  background: "#ebedf2",
                  padding: "6px 13px",
                  borderRadius: "100px",
                  fontWeight: 500,
                }}
              >
                {t}
              </span>
            ))}
          </div>
          <div
            className="avi-hero-cta"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
              marginTop: "30px",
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
                padding: "16px 30px",
                borderRadius: "4px",
                textDecoration: "none",
              }}
            >
              Get a Free Estimate
            </Link>
            <Link
              href={`${d.hubHref}#projects`}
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
              More Projects
            </Link>
            <div style={{ display: "flex", gap: "26px", marginLeft: "4px" }}>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-barlow-condensed),sans-serif",
                    fontWeight: 700,
                    fontSize: "28px",
                    color: "#15233a",
                    lineHeight: 1,
                  }}
                >
                  {d.heroStat.num}
                </div>
                <div style={{ color: "#EE6C12", fontSize: "12px", fontWeight: 600, marginTop: "3px" }}>
                  {d.heroStat.numLabel}
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-barlow-condensed),sans-serif",
                    fontWeight: 700,
                    fontSize: "28px",
                    color: "#15233a",
                    lineHeight: 1,
                  }}
                >
                  {d.heroStat.sub}
                </div>
                <div style={{ color: "#5a6473", fontSize: "12px", fontWeight: 600, marginTop: "3px" }}>
                  {d.heroStat.subLabel}
                </div>
              </div>
            </div>
          </div>
            </div>
          </div>
        </section>

        {/* story + facts sidebar */}
        <section
          className="avi-pad"
          style={{ padding: "78px 56px", background: "#ffffff" }}
        >
          <div
            className="avi-grid-2-uneven"
            data-reveal-group
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 0.8fr",
              gap: "56px",
              alignItems: "start",
            }}
          >
            {/* prose */}
            <div>
              <span style={eyebrow}>{d.overviewEyebrow}</span>
              <h2 className="avi-h2" style={{ ...h2Base, maxWidth: "520px" }}>
                {d.overviewTitle}
              </h2>
              <div style={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: "28px" }}>
                <div>
                  <h3 style={proseTitle}>{d.challengeTitle}</h3>
                  <p style={proseBody}>{d.challengeBody}</p>
                </div>
                <div>
                  <h3 style={proseTitle}>{d.solutionTitle}</h3>
                  <p style={proseBody}>{d.solutionBody}</p>
                </div>
                <div>
                  <h3 style={proseTitle}>{d.resultTitle}</h3>
                  <p style={proseBody}>{d.resultBody}</p>
                </div>
              </div>
            </div>

            {/* facts card */}
            <div
              className="avi-facts-card"
              style={{
                position: "sticky",
                top: "96px",
                background: "#f8f9fc",
                border: "1px solid #e0e4ea",
                borderRadius: "10px",
                padding: "28px 26px",
              }}
            >
              <h3
                style={{
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 700,
                  fontSize: "21px",
                  color: "#15233a",
                  marginBottom: "18px",
                }}
              >
                {d.factsTitle}
              </h3>
              <dl style={{ margin: 0, display: "flex", flexDirection: "column" }}>
                {d.facts.map((f, i) => (
                  <div
                    key={f.label}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: "16px",
                      padding: "12px 0",
                      borderTop: i === 0 ? "none" : "1px solid #e6e9ef",
                    }}
                  >
                    <dt
                      style={{
                        fontFamily: "var(--font-space-grotesk),monospace",
                        fontSize: "12px",
                        letterSpacing: "0.05em",
                        textTransform: "uppercase",
                        color: "#868d9a",
                        flex: "none",
                      }}
                    >
                      {f.label}
                    </dt>
                    <dd
                      style={{
                        margin: 0,
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "#15233a",
                        textAlign: "right",
                        lineHeight: 1.35,
                      }}
                    >
                      {f.value}
                    </dd>
                  </div>
                ))}
              </dl>
              <Link
                href={`${d.hubHref}#estimate`}
                style={{
                  display: "block",
                  textAlign: "center",
                  marginTop: "22px",
                  background: "#EE6C12",
                  color: "#fff",
                  fontFamily: "var(--font-barlow-condensed),sans-serif",
                  fontWeight: 700,
                  fontSize: "16px",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  padding: "14px",
                  borderRadius: "4px",
                  textDecoration: "none",
                }}
              >
                Get a Free Estimate
              </Link>
            </div>
          </div>
        </section>

        {/* materials & scope */}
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
              <div style={{ display: "inline-flex", alignItems: "center", gap: "9px", marginBottom: "14px" }}>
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
                  {d.materialsEyebrow}
                </span>
              </div>
              <h2 className="avi-h2" style={{ ...h2Base, marginTop: 0, maxWidth: "560px" }}>
                {d.materialsTitle}
              </h2>
            </div>
            <p style={{ maxWidth: "340px", fontSize: "16px", color: "#5a6473", lineHeight: 1.5 }}>
              {d.materialsIntro}
            </p>
          </div>
          <div
            className="avi-grid-4"
            data-reveal-group
            style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: "18px" }}
          >
            {d.materials.map((m, i) => {
              const last = i === d.materials.length - 1;
              return (
                <div
                  key={m.title}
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
                        background: "linear-gradient(90deg,rgba(238,108,18,0.8),rgba(238,108,18,0.1))",
                      }}
                    />
                  </div>
                  <h3 style={proseTitle}>{m.title}</h3>
                  <p style={{ fontSize: "15px", color: "#5a6473", lineHeight: 1.55, marginTop: "9px" }}>
                    {m.body}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* service-area SEO prose + testimonial */}
        <section
          className="avi-pad"
          style={{ padding: "78px 56px", background: "#ffffff" }}
        >
          <div
            className="avi-grid-2-uneven"
            data-reveal-group
            style={{
              display: "grid",
              gridTemplateColumns: "1.2fr 0.8fr",
              gap: "56px",
              alignItems: "start",
            }}
          >
            <div>
              <h2 className="avi-h2" style={{ ...h2Base, fontSize: "40px", maxWidth: "560px" }}>
                {d.areaTitle}
              </h2>
              <div style={{ marginTop: "26px", display: "flex", flexDirection: "column", gap: "18px" }}>
                {d.areaParagraphs.map((p, i) => (
                  <p key={i} style={{ fontSize: "17px", lineHeight: 1.7, color: "#4a5566" }}>
                    {p}
                  </p>
                ))}
              </div>
            </div>

            {/* testimonial */}
            <figure
              style={{
                margin: 0,
                background: "#15233a",
                borderRadius: "10px",
                padding: "32px 30px",
                color: "#fff",
              }}
            >
              <div style={{ color: "#EE6C12", fontSize: "26px", letterSpacing: "2px" }}>★★★★★</div>
              <blockquote
                style={{
                  margin: "16px 0 0",
                  fontSize: "19px",
                  lineHeight: 1.6,
                  color: "#e7ecf3",
                  fontStyle: "italic",
                }}
              >
                &ldquo;{d.testimonial.content}&rdquo;
              </blockquote>
              <figcaption
                style={{
                  marginTop: "22px",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                }}
              >
                <span
                  style={{
                    flex: "none",
                    width: "46px",
                    height: "46px",
                    borderRadius: "50%",
                    background: "#EE6C12",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-barlow-condensed),sans-serif",
                    fontWeight: 700,
                    fontSize: "20px",
                    color: "#fff",
                  }}
                >
                  {d.testimonial.initials}
                </span>
                <span>
                  <span
                    style={{
                      display: "block",
                      fontFamily: "var(--font-barlow-condensed),sans-serif",
                      fontWeight: 700,
                      fontSize: "18px",
                    }}
                  >
                    {d.testimonial.name}
                  </span>
                  <span style={{ fontSize: "14px", color: "#9fb0c4" }}>{d.testimonial.tag}</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* related services */}
        <section
          className="avi-pad"
          style={{ padding: "60px 56px", background: "#ffffff" }}
        >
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
              {d.formTitle}
            </h2>
            <p style={{ fontSize: "18px", color: "#aab4c2", lineHeight: 1.6, marginTop: "16px" }}>
              {d.formSubhead}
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
