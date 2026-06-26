/**
 * Swappable photo placeholder. Mirrors the striped-gradient "photo" stubs from the
 * design references. Replace each usage with a real <Image> when photography is ready
 * — keep the wrapper styles (height, radius, border) and drop the image inside.
 */
export default function PhotoPlaceholder({
  label,
  bg,
  labelStyle,
  style,
  children,
}: {
  label?: string;
  /** CSS background-image value (the diagonal stripe pattern from the design). */
  bg: string;
  labelStyle?: React.CSSProperties;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}) {
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: bg,
        ...style,
      }}
    >
      {label && (
        <span
          style={{
            fontFamily: "var(--font-space-grotesk),monospace",
            fontSize: "12px",
            color: "#99a0ac",
            letterSpacing: "0.08em",
            ...labelStyle,
          }}
        >
          {label}
        </span>
      )}
      {children}
    </div>
  );
}

/** Diagonal stripe presets used across the design. */
export const STRIPES = {
  // Landing hero / service hero (dark navy)
  dark:
    "repeating-linear-gradient(135deg,#1b2d47 0,#1b2d47 16px,#15233a 16px,#15233a 32px)",
  darkHero:
    "repeating-linear-gradient(135deg,#1b2d47 0,#1b2d47 14px,#15233a 14px,#15233a 28px)",
  // Landing service cards
  card:
    "repeating-linear-gradient(135deg,#e4e8ef 0,#e4e8ef 14px,#f1f4f8 14px,#f1f4f8 28px)",
  // Landing bento projects
  bento:
    "repeating-linear-gradient(135deg,#e6eaf0 0,#e6eaf0 13px,#f2f4f8 13px,#f2f4f8 26px)",
  // Service-page project cards
  project:
    "repeating-linear-gradient(135deg,#e6eaf0 0,#e6eaf0 12px,#f2f4f8 12px,#f2f4f8 24px)",
};
