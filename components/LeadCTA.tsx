"use client";

import { useLeadModal } from "./LeadModalProvider";

/**
 * A reserve/book button that opens the shared lead-capture modal.
 *
 * Drop-in replacement for the `<a href="#reserve">` CTAs — it takes the same
 * className/style so each section keeps its own styling, and can be rendered
 * from a server component.
 *
 * `plan` records which CTA the visitor came through, so the saved lead says
 * whether it was the hero, a pricing tier, the scholarship panel, etc.
 */
export default function LeadCTA({
  children,
  className,
  style,
  plan,
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  plan?: string;
  onClick?: () => void;
}) {
  const { open } = useLeadModal();
  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={() => {
        onClick?.();
        open(plan);
      }}
    >
      {children}
    </button>
  );
}
