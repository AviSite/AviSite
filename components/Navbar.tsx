"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { allSubServices } from "@/lib/subservices";

type ActiveNav = "home" | "outdoor" | "exteriors";
type HubKey = "decks" | "siding" | "windows";

/* Hub triggers (each opens a mega-menu of its sub-services). The sub-service
   lists themselves are derived from allSubServices, so a new page added in
   lib/subservices.ts shows up here automatically. */
const HUBS: { key: HubKey; label: string; href: string; tagline: string }[] = [
  {
    key: "decks",
    label: "Outdoor Living",
    href: "/decks",
    tagline: "Decks, railings, pergolas & fencing — built by our own crews.",
  },
  {
    key: "siding",
    label: "Siding & Exteriors",
    href: "/siding",
    tagline: "Siding, trim & seamless gutters that protect and refresh your home.",
  },
  {
    key: "windows",
    label: "Windows & Doors",
    href: "/windows",
    tagline: "Energy-efficient windows and doors, measured and installed right.",
  },
];

function subsFor(hub: HubKey) {
  return Object.values(allSubServices)
    .filter((s) => s.hub === hub)
    .map((s) => ({ label: s.breadcrumbName, href: `/${s.hub}/${s.slug}` }));
}

const linkBase: React.CSSProperties = {
  fontFamily: "var(--font-barlow-condensed),sans-serif",
  fontSize: "15px",
  fontWeight: 600,
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  textDecoration: "none",
  padding: "0 22px",
  height: "100%",
  display: "flex",
  alignItems: "center",
  gap: "7px",
  whiteSpace: "nowrap",
  background: "none",
  border: "none",
  cursor: "pointer",
};

function Caret({ open }: { open: boolean }) {
  return (
    <svg
      className="avi-nav-caret"
      width="10"
      height="10"
      viewBox="0 0 10 10"
      fill="none"
      aria-hidden
      style={{ transform: open ? "rotate(180deg)" : "none" }}
    >
      <path
        d="M1 3l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Navbar({
  activeNav,
}: {
  activeNav?: ActiveNav;
  /** Accepted for call-site compatibility; nav anchors are page-local. */
  variant?: "landing" | "service";
}) {
  const pathname = usePathname();

  // Landing, hub and sub-service pages render their own #estimate form, so the
  // CTA stays a local anchor there. Project pages don't have one — send those
  // to their hub's form; anything else (privacy, 404) goes to the landing form.
  const projectHub = pathname.match(/^\/(decks|siding|windows)\/projects\//)?.[1];
  const hasLocalForm =
    pathname === "/" || /^\/(decks|siding|windows)(\/[\w-]+)?\/?$/.test(pathname);
  const contactHref = projectHub
    ? `/${projectHub}#estimate`
    : hasLocalForm
      ? "#estimate"
      : "/#estimate";

  const [openHub, setOpenHub] = useState<HubKey | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileHub, setMobileHub] = useState<HubKey | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const isHubActive = (href: string) =>
    pathname === href || pathname.startsWith(href + "/");
  const isHome = pathname === "/" && activeNav === "home";

  // Subtle elevation once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything on route change + on Escape.
  useEffect(() => {
    setOpenHub(null);
    setMenuOpen(false);
    setMobileHub(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenHub(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header
      className="avi-pad"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 56px",
        background: scrolled ? "rgba(255,255,255,0.92)" : "#ffffff",
        backdropFilter: scrolled ? "saturate(180%) blur(10px)" : "none",
        WebkitBackdropFilter: scrolled ? "saturate(180%) blur(10px)" : "none",
        borderBottom: "1px solid",
        borderColor: scrolled ? "#e0e4ea" : "transparent",
        boxShadow: scrolled ? "0 8px 24px rgba(21,35,58,0.07)" : "none",
        transition:
          "background .25s ease, box-shadow .25s ease, border-color .25s ease",
        position: "sticky",
        top: 0,
        zIndex: 50,
        height: "66px",
      }}
    >
      <Link href="/" style={{ display: "block", flex: "none" }}>
        <Image
          src="/logo.png"
          alt="AVI Exteriors LLC"
          width={47}
          height={36}
          priority
          style={{ height: "36px", width: "auto", display: "block" }}
        />
      </Link>

      <nav
        className="avi-nav-links"
        style={{ display: "flex", alignItems: "center", height: "100%" }}
      >
        <Link
          href="/"
          className="avi-navlink"
          data-active={isHome}
          style={linkBase}
        >
          Home
        </Link>

        {HUBS.map((hub) => {
          const open = openHub === hub.key;
          const subs = subsFor(hub.key);
          return (
            <div
              key={hub.key}
              style={{ position: "relative", height: "100%" }}
              onMouseEnter={() => setOpenHub(hub.key)}
              onMouseLeave={() => setOpenHub((h) => (h === hub.key ? null : h))}
            >
              <Link
                href={hub.href}
                className="avi-navlink"
                data-active={isHubActive(hub.href)}
                data-open={open}
                aria-expanded={open}
                style={linkBase}
                onFocus={() => setOpenHub(hub.key)}
              >
                {hub.label}
                <Caret open={open} />
              </Link>

              {open && (
                <div
                  className="avi-mega"
                  style={{
                    position: "absolute",
                    top: "100%",
                    left: 0,
                    paddingTop: "12px",
                    zIndex: 60,
                  }}
                >
                  <div
                    style={{
                      width: "440px",
                      background: "#ffffff",
                      borderRadius: "14px",
                      border: "1px solid #e0e4ea",
                      borderTop: "3px solid #ee6c12",
                      boxShadow: "0 24px 56px rgba(21,35,58,0.18)",
                      padding: "20px 18px 16px",
                    }}
                  >
                    {/* eyebrow + tagline */}
                    <div style={{ padding: "0 12px 14px" }}>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "9px",
                          marginBottom: "8px",
                        }}
                      >
                        <span
                          style={{
                            width: "22px",
                            height: "3px",
                            background: "#ee6c12",
                            borderRadius: "2px",
                          }}
                        />
                        <span
                          style={{
                            fontFamily: "var(--font-space-grotesk),monospace",
                            fontSize: "11px",
                            fontWeight: 600,
                            letterSpacing: "0.18em",
                            textTransform: "uppercase",
                            color: "#868d9a",
                          }}
                        >
                          {hub.label}
                        </span>
                      </div>
                      <p
                        style={{
                          fontFamily: "var(--font-barlow-condensed),sans-serif",
                          fontSize: "16px",
                          lineHeight: 1.3,
                          color: "rgba(21,35,58,0.7)",
                          maxWidth: "360px",
                        }}
                      >
                        {hub.tagline}
                      </p>
                    </div>

                    {/* sub-service grid */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "2px",
                      }}
                    >
                      {subs.map((s) => (
                        <Link key={s.href} href={s.href} className="avi-mega-item">
                          <span className="avi-mega-dot" />
                          <span
                            style={{
                              fontFamily: "var(--font-barlow-condensed),sans-serif",
                              fontSize: "15.5px",
                              fontWeight: 600,
                              letterSpacing: "0.01em",
                              lineHeight: 1.15,
                            }}
                          >
                            {s.label}
                          </span>
                          <span className="avi-mega-arrow" aria-hidden>
                            →
                          </span>
                        </Link>
                      ))}
                    </div>

                    {/* footer: view all */}
                    <div
                      style={{
                        marginTop: "12px",
                        paddingTop: "13px",
                        borderTop: "1px solid #ebedf2",
                      }}
                    >
                      <Link
                        href={hub.href}
                        className="avi-mega-viewall"
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "8px",
                          padding: "0 12px",
                          fontFamily: "var(--font-barlow-condensed),sans-serif",
                          fontWeight: 700,
                          fontSize: "13px",
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          color: "#ee6c12",
                          textDecoration: "none",
                        }}
                      >
                        View all {hub.label}
                        <span aria-hidden>→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}

        <Link href={contactHref} className="avi-navlink" style={linkBase}>
          Contact
        </Link>
      </nav>

      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <a
          href="tel:8023213332"
          className="avi-nav-phone"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "7px",
            fontFamily: "var(--font-barlow-condensed),sans-serif",
            fontWeight: 600,
            fontSize: "16px",
            color: "rgba(21,35,58,0.55)",
            textDecoration: "none",
            letterSpacing: "0.04em",
            whiteSpace: "nowrap",
          }}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden
            style={{ flex: "none" }}
          >
            <path
              d="M6.6 10.8a15.5 15.5 0 006.6 6.6l2.2-2.2a1 1 0 011-.24c1.1.37 2.3.57 3.5.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.2.2 2.4.57 3.5a1 1 0 01-.24 1l-2.23 2.3z"
              fill="#ee6c12"
            />
          </svg>
          (802) 321-3332
        </a>
        <a
          href={contactHref}
          className="avi-nav-cta"
          style={{
            background: "#15233a",
            color: "#fff",
            fontFamily: "var(--font-barlow-condensed),sans-serif",
            fontWeight: 700,
            fontSize: "14px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            padding: "11px 22px",
            borderRadius: "3px",
            textDecoration: "none",
          }}
        >
          Free Estimate
        </a>

        {/* mobile hamburger — shown only when the inline nav is hidden */}
        <button
          type="button"
          className="avi-nav-burger"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
          style={{
            display: "none",
            flexDirection: "column",
            justifyContent: "center",
            gap: "5px",
            width: "42px",
            height: "42px",
            padding: "0 9px",
            background: "none",
            border: "1px solid #e0e4ea",
            borderRadius: "6px",
            cursor: "pointer",
          }}
        >
          <span
            style={{
              display: "block",
              height: "2px",
              background: "#15233a",
              borderRadius: "2px",
              transition: "transform .25s ease, opacity .25s ease",
              transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none",
            }}
          />
          <span
            style={{
              display: "block",
              height: "2px",
              background: "#15233a",
              borderRadius: "2px",
              transition: "opacity .2s ease",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            style={{
              display: "block",
              height: "2px",
              background: "#15233a",
              borderRadius: "2px",
              transition: "transform .25s ease, opacity .25s ease",
              transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none",
            }}
          />
        </button>
      </div>

      {/* mobile menu panel */}
      {menuOpen && (
        <div
          className="avi-mobile-menu"
          style={{
            position: "absolute",
            top: "66px",
            left: 0,
            right: 0,
            background: "#ffffff",
            borderTop: "3px solid #EE6C12",
            borderBottom: "1px solid #e0e4ea",
            boxShadow: "0 16px 36px rgba(21,35,58,0.16)",
            padding: "10px 22px 18px",
            display: "flex",
            flexDirection: "column",
            zIndex: 60,
            maxHeight: "calc(100vh - 66px)",
            overflowY: "auto",
          }}
        >
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: "var(--font-barlow-condensed),sans-serif",
              fontWeight: 600,
              fontSize: "16px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#15233a",
              textDecoration: "none",
              padding: "13px 4px",
              borderBottom: "1px solid #f0ede7",
            }}
          >
            Home
          </Link>

          {HUBS.map((hub) => {
            const expanded = mobileHub === hub.key;
            return (
              <div key={hub.key}>
                <button
                  type="button"
                  className="avi-macc-toggle"
                  aria-expanded={expanded}
                  onClick={() =>
                    setMobileHub((h) => (h === hub.key ? null : hub.key))
                  }
                >
                  {hub.label}
                  <Caret open={expanded} />
                </button>
                <div className="avi-macc-panel" data-open={expanded}>
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      padding: "4px 0 10px 14px",
                    }}
                  >
                    {subsFor(hub.key).map((s) => (
                      <Link
                        key={s.href}
                        href={s.href}
                        onClick={() => setMenuOpen(false)}
                        style={{
                          fontFamily: "var(--font-barlow-condensed),sans-serif",
                          fontWeight: 500,
                          fontSize: "15px",
                          letterSpacing: "0.04em",
                          color: "rgba(21,35,58,0.72)",
                          textDecoration: "none",
                          padding: "9px 0",
                        }}
                      >
                        {s.label}
                      </Link>
                    ))}
                    <Link
                      href={hub.href}
                      onClick={() => setMenuOpen(false)}
                      style={{
                        fontFamily: "var(--font-barlow-condensed),sans-serif",
                        fontWeight: 700,
                        fontSize: "13px",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "#ee6c12",
                        textDecoration: "none",
                        padding: "10px 0 4px",
                      }}
                    >
                      View all {hub.label} →
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}

          <Link
            href={contactHref}
            onClick={() => setMenuOpen(false)}
            style={{
              fontFamily: "var(--font-barlow-condensed),sans-serif",
              fontWeight: 600,
              fontSize: "16px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#15233a",
              textDecoration: "none",
              padding: "13px 4px",
              borderBottom: "1px solid #f0ede7",
            }}
          >
            Contact
          </Link>

          <a
            href="tel:8023213332"
            style={{
              fontFamily: "var(--font-barlow-condensed),sans-serif",
              fontWeight: 700,
              fontSize: "20px",
              color: "#15233a",
              textDecoration: "none",
              padding: "16px 4px 6px",
            }}
          >
            (802) 321-3332
          </a>
        </div>
      )}
    </header>
  );
}
