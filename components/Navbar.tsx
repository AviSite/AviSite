"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type ActiveNav = "home" | "outdoor" | "exteriors";

const linkBase: React.CSSProperties = {
  fontFamily: "'Barlow Condensed',sans-serif",
  fontSize: "15px",
  letterSpacing: "0.14em",
  textTransform: "uppercase",
  textDecoration: "none",
  padding: "0 22px",
  height: "100%",
  display: "flex",
  alignItems: "center",
  whiteSpace: "nowrap",
};

const inactive: React.CSSProperties = {
  fontWeight: 600,
  color: "rgba(21,35,58,0.6)",
};

const active: React.CSSProperties = {
  fontWeight: 700,
  color: "#EE6C12",
  boxShadow: "inset 0 -3px 0 #EE6C12",
};

const caret = <span style={{ fontSize: "9px", opacity: 0.75 }}>▾</span>;

type DropItem = { href: string; label: string };

export default function Navbar({
  activeNav,
  /** "landing" keeps in-page anchors local (#about); "service" points them to the home page (/#about). */
  variant = "service",
}: {
  activeNav: ActiveNav;
  variant?: "landing" | "service";
}) {
  const aboutHref = variant === "landing" ? "#about" : "/#about";
  // Every page (landing + service) has its own #estimate section, so Contact /
  // the CTA stay local anchors; only #about lives on the home page.
  const contactHref = "#estimate";
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDrop, setOpenDrop] = useState<"outdoor" | "exteriors" | null>(null);

  return (
    <header
      className="avi-pad"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 56px",
        background: "#ffffff",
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
          width={150}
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
          style={{ ...linkBase, ...(activeNav === "home" ? active : inactive) }}
        >
          Home
        </Link>

        <NavDropdown
          label="Outdoor Living"
          href="/decks"
          isActive={activeNav === "outdoor"}
          isOpen={openDrop === "outdoor"}
          onOpen={() => setOpenDrop("outdoor")}
          onClose={() => setOpenDrop((d) => (d === "outdoor" ? null : d))}
          items={[
            { href: "/decks", label: "Decks & Outdoor Living" },
            { href: "/fencing", label: "Fencing" },
          ]}
        />

        <NavDropdown
          label="Exteriors"
          href="/siding"
          isActive={activeNav === "exteriors"}
          isOpen={openDrop === "exteriors"}
          onOpen={() => setOpenDrop("exteriors")}
          onClose={() => setOpenDrop((d) => (d === "exteriors" ? null : d))}
          items={[
            { href: "/siding", label: "Siding & Exteriors" },
            { href: "/windows", label: "Windows & Doors" },
          ]}
        />

        <Link href={aboutHref} style={{ ...linkBase, ...inactive }}>
          About
        </Link>
        <Link href={contactHref} style={{ ...linkBase, ...inactive }}>
          Contact
        </Link>
      </nav>

      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <a
          href="tel:2155550142"
          className="avi-nav-phone"
          style={{
            fontFamily: "'Barlow Condensed',sans-serif",
            fontWeight: 600,
            fontSize: "16px",
            color: "rgba(21,35,58,0.45)",
            textDecoration: "none",
            letterSpacing: "0.04em",
            whiteSpace: "nowrap",
          }}
        >
          (215) 555-0142
        </a>
        <a
          href={contactHref}
          className="avi-nav-cta"
          style={{
            background: "#15233a",
            color: "#fff",
            fontFamily: "'Barlow Condensed',sans-serif",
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
            border: "1px solid #e6e3dd",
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
            borderBottom: "1px solid #e6e3dd",
            boxShadow: "0 16px 36px rgba(21,35,58,0.16)",
            padding: "10px 22px 18px",
            display: "flex",
            flexDirection: "column",
            zIndex: 60,
          }}
          onClick={() => setMenuOpen(false)}
        >
          <MobileLink href="/" label="Home" />
          <MobileLink href="/decks" label="Decks & Outdoor Living" />
          <MobileLink href="/fencing" label="Fencing" />
          <MobileLink href="/siding" label="Siding & Exteriors" />
          <MobileLink href="/windows" label="Windows & Doors" />
          <MobileLink href={aboutHref} label="About" />
          <MobileLink href={contactHref} label="Contact" />
          <a
            href="tel:2155550142"
            style={{
              fontFamily: "'Barlow Condensed',sans-serif",
              fontWeight: 700,
              fontSize: "20px",
              color: "#15233a",
              textDecoration: "none",
              padding: "14px 4px 6px",
            }}
          >
            (215) 555-0142
          </a>
        </div>
      )}
    </header>
  );
}

/**
 * Desktop nav dropdown. Open/close is driven by React state + inline styles
 * (not a global :hover CSS rule) so the panel is reliably hidden by default
 * regardless of stylesheet load order.
 */
function NavDropdown({
  label,
  href,
  isActive,
  isOpen,
  onOpen,
  onClose,
  items,
}: {
  label: string;
  href: string;
  isActive: boolean;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  items: DropItem[];
}) {
  return (
    <div
      style={{ position: "relative", height: "100%" }}
      onMouseEnter={onOpen}
      onMouseLeave={onClose}
    >
      <Link
        href={href}
        style={{ ...linkBase, gap: "6px", ...(isActive ? active : inactive) }}
      >
        {label} {caret}
      </Link>
      <div
        style={{
          position: "absolute",
          top: "100%",
          left: 0,
          minWidth: "232px",
          background: "#fff",
          border: "1px solid #e6e3dd",
          borderTop: "3px solid #EE6C12",
          boxShadow: "0 16px 36px rgba(21,35,58,0.16)",
          padding: "6px",
          display: "flex",
          flexDirection: "column",
          zIndex: 60,
          opacity: isOpen ? 1 : 0,
          visibility: isOpen ? "visible" : "hidden",
          transform: isOpen ? "translateY(0)" : "translateY(8px)",
          transition:
            "opacity .18s ease, transform .18s ease, visibility .18s",
        }}
      >
        {items.map((it) => (
          <NavDropItem key={it.href} href={it.href} label={it.label} />
        ))}
      </div>
    </div>
  );
}

function NavDropItem({ href, label }: DropItem) {
  const [hover, setHover] = useState(false);
  return (
    <Link
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontFamily: "'Barlow Condensed',sans-serif",
        fontWeight: 600,
        fontSize: "14px",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: hover ? "#EE6C12" : "#15233a",
        textDecoration: "none",
        padding: "12px 16px",
        borderRadius: "4px",
        whiteSpace: "nowrap",
        background: hover ? "#f5f3ef" : "transparent",
        transition: "background .15s ease, color .15s ease",
      }}
    >
      {label}
    </Link>
  );
}

function MobileLink({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      style={{
        fontFamily: "'Barlow Condensed',sans-serif",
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
      {label}
    </Link>
  );
}
