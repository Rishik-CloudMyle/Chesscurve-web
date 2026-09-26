import SectionEyebrow from "./SectionEyebrow";

/**
 * Figma's "Heading box" component — the eyebrow / title / description stack
 * that opens every section on /about.
 *
 * This mirrors a real component in the Figma file rather than inventing an
 * abstraction: the seven instances differ only in alignment, eyebrow tone,
 * title size and whether they carry a description or a trailing slot.
 *
 * Measured from the instances (all seven agree):
 *   box  → vertical, 20px gap, 16px side padding, 768 wide (448 when left)
 *   title + description → nested, 16px gap
 *   title 624 wide (416 when left), description 500 (416 when left)
 *   title  48/54/-3%   — Hero is 64/70, Vision/Mission is 32/36
 *   description 18/28/-1%, #404040 on light
 */
/**
 * Figma's mobile heading is 32/38/-3%. That is NOT the heading-small token
 * (32/36) — the mobile frames carry instance overrides rather than named text
 * styles, so the mobile step has to be spelled out and `lg:` restores the
 * token. `lg:leading-` is required because `leading-[38px]` sets --tw-leading,
 * which the token's line-height would otherwise inherit.
 */
const TITLE_DEFAULT =
  "text-[32px] leading-[38px] tracking-[-0.03em] lg:text-heading-large lg:leading-[54px]";

export default function SectionHeading({
  eyebrow,
  tone = "purple",
  align = "center",
  title,
  description,
  slot,
  onDark = false,
  titleClassName = TITLE_DEFAULT,
  descriptionClassName = "",
  eyebrowClassName = "",
  className = "",
}: {
  /** A string renders as a SectionEyebrow pill; pass a node for a custom one. */
  eyebrow: React.ReactNode;
  tone?: "purple" | "pink" | "orange" | "blue";
  align?: "center" | "left";
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Optional trailing block — Figma calls it "slot" (the Hero's chip row). */
  slot?: React.ReactNode;
  /** Switches the title and description to their on-#0b0b0b colours. */
  onDark?: boolean;
  /** Overrides the title size; defaults to Figma's 32/38 mobile → 48/54 desktop. */
  titleClassName?: string;
  /** extra classes on the description (e.g. Figma Body-medium's -1% tracking) */
  descriptionClassName?: string;
  /** extra classes on a string eyebrow pill */
  eyebrowClassName?: string;
  className?: string;
}) {
  const centred = align === "center";

  return (
    <div
      className={`flex w-full flex-col gap-5 px-2 lg:px-4 ${
        centred ? "mx-auto max-w-[768px] items-center text-center" : "max-w-[448px] items-start text-left"
      } ${className}`}
    >
      {typeof eyebrow === "string" ? (
        <SectionEyebrow tone={tone} className={eyebrowClassName}>
          {eyebrow}
        </SectionEyebrow>
      ) : (
        eyebrow
      )}

      <div className={`flex w-full flex-col gap-2 lg:gap-4 ${centred ? "items-center" : "items-start"}`}>
        <h2
          className={`w-full font-medium ${titleClassName} ${
            centred ? "max-w-[624px]" : "max-w-[416px]"
          } ${onDark ? "text-white" : "text-[#0b0b0b]"}`}
        >
          {title}
        </h2>

        {description && (
          <p
            className={`w-full text-body-base lg:text-body-medium ${descriptionClassName} ${centred ? "max-w-[500px]" : "max-w-[416px]"} ${
              onDark ? "text-white/70" : "text-[#404040]"
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {slot}
    </div>
  );
}
