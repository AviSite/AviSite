import Image from "next/image";

/**
 * Swappable photo placeholder. Mirrors the striped-gradient "photo" stubs from the
 * design references. When `src` is set it renders a real <Image fill> over the
 * striped background (which then just acts as a load-time backdrop); otherwise it
 * falls back to the striped placeholder with its `label`.
 */
export default function PhotoPlaceholder({
  label,
  bg,
  labelStyle,
  style,
  children,
  src,
  alt,
  priority,
  sizes,
  fit = "cover",
  quality,
  className,
}: {
  label?: string;
  /** CSS background-image value (the diagonal stripe pattern from the design). */
  bg: string;
  labelStyle?: React.CSSProperties;
  style?: React.CSSProperties;
  className?: string;
  children?: React.ReactNode;
  /** Real photo source. When set, an <Image fill> is rendered instead of the label. */
  src?: string;
  alt?: string;
  priority?: boolean;
  sizes?: string;
  /** How the photo fills the frame. "cover" crops to fill, "contain" shows the whole photo. */
  fit?: "cover" | "contain";
  quality?: number;
}) {
  return (
    <div
      className={className}
      style={{
        position: "relative",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundImage: bg,
        overflow: "hidden",
        ...style,
      }}
    >
      {src && (
        <Image
          src={src}
          alt={alt ?? label ?? ""}
          fill
          priority={priority}
          quality={quality}
          sizes={sizes ?? "100vw"}
          style={{ objectFit: fit }}
        />
      )}
      {!src && label && (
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
