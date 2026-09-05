import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
  mobileGutter = false,
}: {
  children: ReactNode;
  className?: string;
  /**
   * Figma's mobile frames gutter the row by 8px, not 24 (390 - 16 = 374).
   * Opt in per section; the default keeps the 24px every existing caller
   * already renders with, so / and /program are unaffected.
   *
   * PageGrid takes the same flag and MUST be given it alongside this one —
   * it paints the vertical rails at its own copy of this padding, so setting
   * only one leaves the rails and the content on different edges.
   */
  mobileGutter?: boolean;
}) {
  return (
    <div
      className={`mx-auto w-full max-w-[1328px] lg:w-[87.8%] ${
        mobileGutter ? "px-2 lg:px-6" : "px-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  tone = "light",
}: {
  children: ReactNode;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold ${
        tone === "dark"
          ? "border-white/15 bg-white/5 text-white/80"
          : "border-line bg-white text-ink-soft shadow-sm"
      }`}
    >
      {children}
    </span>
  );
}

export function Heading({
  children,
  emphasis,
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  emphasis?: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <h2
      className={`balance font-display text-[clamp(28px,4vw,42px)] font-bold leading-[1.12] tracking-tight ${
        tone === "dark" ? "text-white" : "text-ink"
      } ${className}`}
    >
      {children}
      {emphasis && (
        <>
          <br />
          <em className="text-orange not-italic font-serif italic">{emphasis}</em>
        </>
      )}
    </h2>
  );
}

export function PrimaryButton({
  children,
  href = "#",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex h-12 items-center justify-center rounded-xl bg-orange px-6 text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(249,115,22,0.55)] transition-transform hover:scale-[1.02] active:scale-[0.99] ${className}`}
    >
      {children}
    </a>
  );
}

export function SecondaryButton({
  children,
  href = "#",
  tone = "light",
  className = "",
}: {
  children: ReactNode;
  href?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <a
      href={href}
      className={`inline-flex h-12 items-center justify-center rounded-xl border px-6 text-sm font-semibold transition-colors ${
        tone === "dark"
          ? "border-white/25 text-white hover:bg-white/10"
          : "border-line text-ink hover:bg-paper-muted"
      } ${className}`}
    >
      {children}
    </a>
  );
}
