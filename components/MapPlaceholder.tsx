/**
 * Swappable service-area map. By default renders the "embedded map" placeholder box
 * from the design. Pass `embedSrc` (e.g. a Google Maps embed URL) to render a real
 * map iframe instead — the design shipped one for the service pages.
 *
 * When `embedSrcMobile` is set, a second iframe is rendered and CSS swaps which one
 * is visible by breakpoint (see .avi-map-iframe / .avi-map-iframe-mobile in
 * globals.css). The narrow phone frame uses a lower-zoom embed so the map shows a
 * usable area instead of a tiny slice.
 */
const baseIframeStyle: React.CSSProperties = {
  border: 0,
  display: "block",
  position: "absolute",
  top: "-69px",
  left: "-61px",
  width: "calc(100% + 122px)",
  height: "calc(100% + 138px)",
};

function MapIframes({
  embedSrc,
  embedSrcMobile,
}: {
  embedSrc: string;
  embedSrcMobile?: string;
}) {
  return (
    <>
      <iframe
        className="avi-map-iframe"
        src={embedSrc}
        style={baseIframeStyle}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="AVI Exteriors service area map"
      />
      {embedSrcMobile && (
        <iframe
          className="avi-map-iframe-mobile"
          src={embedSrcMobile}
          style={baseIframeStyle}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="AVI Exteriors service area map"
          aria-hidden="true"
        />
      )}
      {/* Transparent overlay swallows clicks/scroll/drag so the map is
          display-only and can't be panned or zoomed. */}
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 1 }} />
    </>
  );
}

export default function MapPlaceholder({
  variant = "landing",
  embedSrc,
  embedSrcMobile,
}: {
  variant?: "landing" | "service";
  embedSrc?: string;
  embedSrcMobile?: string;
}) {
  if (variant === "service") {
    return (
      <div
        className="avi-map-frame"
        style={{
          position: "relative",
          borderRadius: "10px",
          overflow: "hidden",
          boxShadow: "0 18px 44px rgba(21,35,58,0.14)",
          border: "1px solid #e0e4ea",
          height: "600px",
        }}
      >
        {embedSrc ? (
          <MapIframes embedSrc={embedSrc} embedSrcMobile={embedSrcMobile} />
        ) : (
          <Stub />
        )}
      </div>
    );
  }

  // landing
  return (
    <div
      className="avi-map-frame"
      style={{
        position: "relative",
        minHeight: "600px",
        borderRadius: "10px",
        overflow: "hidden",
        border: "1px solid #d2d7df",
        background: "#eef0f3",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 18px 44px rgba(21,35,58,0.14)",
      }}
    >
      {embedSrc ? (
        <MapIframes embedSrc={embedSrc} embedSrcMobile={embedSrcMobile} />
      ) : (
        <span
          style={{
            fontFamily: "var(--font-space-grotesk),monospace",
            fontSize: "13px",
            letterSpacing: "0.08em",
            color: "#9a9fa8",
            textTransform: "uppercase",
          }}
        >
          embedded map
        </span>
      )}
    </div>
  );
}

function Stub() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#eef0f3",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-space-grotesk),monospace",
          fontSize: "13px",
          letterSpacing: "0.08em",
          color: "#9a9fa8",
          textTransform: "uppercase",
        }}
      >
        embedded map
      </span>
    </div>
  );
}
