import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import { Container } from "../ui";

/* Figma "Programs Sections" — desktop 5538:8966, mobile 5538:12481.
   The whole section — header, both program cards, epigraph — sits on ONE
   #f5f5f5 panel inset in the row (pad 64 desktop / 48-8 mobile, gap 56/40).
   The cards are white (#e5e6ec border, 16px radius), each pairing a copy
   column with a tinted stage panel. */

const TIERS = [
  {
    variant: "purple" as const,
    badgeBg: "#9c33ff",
    badgeIcon: "/assets/programs/icon-purple-badge.svg",
    /* The export is the 17.5px glyph frame plus baked drop-shadow bleed;
       Figma re-expands it with these insets around the centred frame
       (node 5538:8983). */
    badgeIconInset: "0 -16.67% -51.67% -16.67%",
    badgeLabel: "GRADUATION",
    badgeColor: "#9c33ff",
    panelBg: "#e6d0ff",
    checkIcon: "/assets/programs/icon-checkmark-purple.svg",
    stageColor: "#0b0b0b",
    title: "Build a strong foundation. Graduate with confidence.",
    desc: "A 6-semester program for students aged 4+, taking them from beginner to advanced competitive chess through a structured, engaging curriculum.",
    checklist: [
      "Very strong chess fundamentals",
      "Structured semester learning",
      "Tournament-ready skills",
      "AI-powered progress tracking",
      "Official Graduation Certificate",
      "FIDE rating",
    ],
    stages: [
      { label: "Stage: Foundation", range: "Semester 1-2", rating: "500-1000" },
      { label: "Stage: Development", range: "Semester 3-4", rating: "1000-1600" },
      { label: "Stage: Advanced", range: "Semester 5-6", rating: "1600-2100" },
    ],
  },
  {
    variant: "pink" as const,
    badgeBg: "#ec1380",
    badgeIcon: "/assets/programs/icon-pink-badge.svg",
    // per node 5538:9111
    badgeIconInset: "0 -8.83% -50.36% -8.79%",
    badgeLabel: "POST GRADUATION",
    badgeColor: "#ec1380",
    panelBg: "#fee5f5",
    checkIcon: "/assets/programs/icon-checkmark-pink.svg",
    stageColor: "#00063d",
    title: "For players ready to compete at the highest level.",
    desc: "A 4-semester high-performance program for ambitious players preparing for National Championships, International Events, and FIDE titles.",
    checklist: [
      "Pathway to CM · FM · IM · GM",
      "Championship-level strategy",
      "International tournament readiness",
      "Elite tournament preparation",
      "Deep game analysis",
      "High-performance coaching",
      "Official Post Graduation Certificate",
    ],
    stages: [
      { label: "Stage: Mastery", range: "Semester 1-2", rating: "2100-2400" },
      { label: "Stage: Elite", range: "Semester 3-4", rating: "2400+" },
    ],
    reversed: true,
  },
];

/* Same fractal-noise grain used on Hero's mentor-photo blobs, but applied as
   an HTML-level mix-blend-overlay layer (matching that proven pattern)
   instead of baked into the SVG — mix-blend-mode inside a rasterised SVG
   asset doesn't reliably render, so the grain has to live in the DOM. */
const GRAIN =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E";

/** Grain wash clipped to a shape's own silhouette via a white alpha mask. */
function Grain({
  mask,
  width,
  height,
  rotate,
}: {
  mask: string;
  width: number;
  height: number;
  rotate?: number;
}) {
  return (
    <div
      aria-hidden
      className="pointer-events-none mix-blend-overlay opacity-60"
      style={{
        gridArea: "1 / 1",
        width,
        height,
        transform: rotate ? `rotate(${rotate}deg)` : undefined,
        backgroundImage: `url("${GRAIN}")`,
        backgroundSize: "120px 120px",
        WebkitMaskImage: `url("${mask}")`,
        maskImage: `url("${mask}")`,
        WebkitMaskSize: "100% 100%",
        maskSize: "100% 100%",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
      }}
    />
  );
}

/* Figma decoration (nodes 5538:9033 purple / 5538:9074 pink) — sharp star
   (#AA6FEC) / blob (#FF81C9) shapes, each with a thin #0b0b0b outline and a
   grain-texture wash clipped to its own silhouette. Fill colours are sampled
   from Figma's own rendered composite (fill + grain-blend), not the raw
   pre-blend layer fill, which renders far lighter than the finished design.
   The small pink star is the one shape Figma leaves flat (no grain). */
/* Every offset in the desktop arrangement below is a raw pixel tuned for the
   560px lg panel, so in a ~359px phone panel blob-purple-2 loomed two-thirds
   clipped behind the cards and blob-pink-3 (right: 302) fell off-canvas
   entirely. Mobile therefore gets its own percentage-based corner arrangement,
   matching Figma mobile: one starburst bleeding in from the top-left and one
   from the bottom-right. */
/** One decorative shape sized as a % of the panel, with its grain wash. */
function MobileShape({
  src,
  mask,
  className,
  rotate,
}: {
  src: string;
  mask?: string;
  className: string;
  rotate: number;
}) {
  return (
    <div className={`absolute ${className}`} style={{ transform: `rotate(${rotate}deg)` }}>
      <img decoding="async" src={src} alt="" className="block h-auto w-full" />
      {mask && (
        <div
          className="pointer-events-none absolute inset-0 opacity-60 mix-blend-overlay"
          style={{
            backgroundImage: `url("${GRAIN}")`,
            backgroundSize: "120px 120px",
            WebkitMaskImage: `url("${mask}")`,
            maskImage: `url("${mask}")`,
            WebkitMaskSize: "100% 100%",
            maskSize: "100% 100%",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
          }}
        />
      )}
    </div>
  );
}

export function MobilePanelDecoration({ variant }: { variant: "purple" | "pink" }) {
  return (
    <div className="pointer-events-none absolute inset-0 [contain:paint] [will-change:transform] lg:hidden" aria-hidden>
      {variant === "purple" ? (
        <>
          <MobileShape src="/assets/programs/blob-purple-1.svg" mask="/assets/programs/mask-purple-1.svg" rotate={-135} className="-left-[12%] -top-[14%] w-[46%]" />
          <MobileShape src="/assets/programs/blob-purple-2.svg" mask="/assets/programs/mask-purple-2.svg" rotate={-135} className="-bottom-[16%] -right-[14%] w-[52%]" />
        </>
      ) : (
        /* Figma's pink panel is a three-shape composition, not two: the pale
           star bleeding in top-left, a saturated blob off the right edge, and
           another off the bottom-left. */
        <>
          <MobileShape src="/assets/programs/blob-pink-1.svg" rotate={-135} className="-left-[14%] -top-[16%] w-[48%]" />
          <MobileShape src="/assets/programs/blob-pink-2.svg" mask="/assets/programs/mask-pink-2.svg" rotate={0} className="-right-[18%] top-[14%] w-[52%]" />
          <MobileShape src="/assets/programs/blob-pink-3.svg" mask="/assets/programs/mask-pink-3.svg" rotate={-110.65} className="-bottom-[18%] -left-[16%] w-[50%]" />
        </>
      )}
    </div>
  );
}

export function PanelDecoration({
  variant,
  starCorner = false,
}: {
  variant: "purple" | "pink";
  /** /program: the big purple star sits in the panel's bottom-right corner
      (anchored to that corner, so it holds for any panel height) */
  starCorner?: boolean;
}) {
  if (variant === "purple") {
    return (
      <div className="pointer-events-none absolute inset-0 hidden [contain:paint] [will-change:transform] lg:block" aria-hidden>
        <div
          className="pointer-events-none absolute grid place-items-center"
          style={{ left: -163, top: -178, width: 331, height: 331 }}
        >
          <img decoding="async"
            src="/assets/programs/blob-purple-1.svg"
            alt=""
            className="rotate-[-135deg]"
            style={{ gridArea: "1 / 1", width: 232, height: 236 }}
          />
          <Grain mask="/assets/programs/mask-purple-1.svg" width={232} height={236} rotate={-135} />
        </div>
        <div
          className="pointer-events-none absolute grid place-items-center"
          style={
            starCorner
              ? { right: -227, bottom: -286, width: 561, height: 561 }
              : { left: 200, top: 121, width: 561, height: 561 }
          }
        >
          <img decoding="async"
            src="/assets/programs/blob-purple-2.svg"
            alt=""
            className="rotate-[-135deg]"
            style={{ gridArea: "1 / 1", width: 394, height: 400 }}
          />
          <Grain mask="/assets/programs/mask-purple-2.svg" width={394} height={400} rotate={-135} />
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 hidden [contain:paint] [will-change:transform] lg:block" aria-hidden>
      <div
        className="pointer-events-none absolute flex items-center justify-center"
        style={{ left: -132, top: -155, width: 331, height: 331 }}
      >
        <img decoding="async"
          src="/assets/programs/blob-pink-1.svg"
          alt=""
          className="rotate-[-135deg]"
          style={{ width: 232, height: 236 }}
        />
      </div>
      <div className="pointer-events-none absolute" style={{ left: 362, top: 67, width: 286, height: 277 }}>
        <img decoding="async" src="/assets/programs/blob-pink-2.svg" alt="" style={{ width: 286, height: 277 }} />
        <div className="absolute inset-0">
          <Grain mask="/assets/programs/mask-pink-2.svg" width={286} height={277} />
        </div>
      </div>
      <div
        className="pointer-events-none absolute grid place-items-center"
        style={{ right: 302, top: 258, width: 406, height: 389 }}
      >
        <img decoding="async"
          src="/assets/programs/blob-pink-3.svg"
          alt=""
          className="rotate-[-110.65deg]"
          style={{ gridArea: "1 / 1", width: 294, height: 323 }}
        />
        <Grain mask="/assets/programs/mask-pink-3.svg" width={294} height={323} rotate={-110.65} />
      </div>
    </div>
  );
}

export default function Programs() {
  return (
    <section id="program" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="flex flex-col items-center gap-10 bg-[#f5f5f5] px-2 py-12 lg:gap-14 lg:p-16">
            {/* header */}
            <Reveal className="mx-auto flex w-full max-w-[768px] flex-col items-center gap-5 text-center lg:px-10">
              <SectionEyebrow tone="pink">Programs</SectionEyebrow>

              <div className="flex flex-col items-center gap-4">
                {/* desktop tracking on 32px mobile type read far too tight —
                   it now steps with the size */}
                <h2 className="flex flex-col text-[32px] leading-[38px] tracking-[-0.03em] lg:text-heading-large lg:leading-[54px]">
                  <span className="font-medium text-[#0b0b0b]">From First Move to</span>
                  <span
                    className="bg-[linear-gradient(100.28deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic text-transparent"
                    style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                  >
                    Grandmaster.
                  </span>
                </h2>
                <p className="max-w-[500px] text-body-base text-[#535353] lg:text-body-medium">
                  Two structured programs. One complete chess journey — designed for every stage of
                  your development.
                </p>
              </div>
            </Reveal>

            {/* program cards */}
            <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-6 lg:gap-8">
              {TIERS.map((tier) => (
                <Reveal
                  key={tier.badgeLabel}
                  className={`flex w-full overflow-hidden rounded-[16px] border border-[#e5e6ec] bg-white max-lg:flex-col ${
                    tier.reversed ? "lg:flex-row-reverse" : "lg:flex-row"
                  }`}
                >
                  <div className="flex flex-1 flex-col gap-6 p-6 text-left sm:p-10">
                    <div className="flex flex-col items-start gap-5">
                      {/* the badge was a flat size-7 at every width; Figma's
                         mobile frame draws it noticeably larger */}
                      <span className="inline-flex items-center gap-2 rounded-[120px] border border-[#e6e6e6] bg-white py-1.5 pl-1.5 pr-3 drop-shadow-[0px_48px_6.5px_rgba(0,0,0,0),0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
                        <span
                          // Figma node 5538:12496: 28px circle, #0b0b0b hairline
                          // + 1.4px hard shadow.
                          className="relative size-7 shrink-0 overflow-hidden rounded-[150px] border border-[#0b0b0b] shadow-[0px_1.4px_0px_0px_#0b0b0b]"
                          style={{ backgroundColor: tier.badgeBg }}
                        >
                          {/* Figma structure (nodes 5538:9110 / 5538:8982): a
                             17.5px glyph frame dead-centred in the 28px circle,
                             with the shadow-bleeding export re-expanded around
                             it by per-icon inset percentages — the bleed
                             differs per icon, so a shared pixel nudge can't
                             centre both. */}
                          <span className="absolute left-1/2 top-1/2 size-[17.5px] -translate-x-1/2 -translate-y-1/2">
                            <span className="absolute" style={{ inset: tier.badgeIconInset }}>
                              <img decoding="async" src={tier.badgeIcon} alt="" className="block size-full max-w-none" />
                            </span>
                          </span>
                        </span>
                        <span
                          className="text-[12px] font-semibold leading-3"
                          style={{ color: tier.badgeColor }}
                        >
                          {tier.badgeLabel}
                        </span>
                      </span>
                      <div className="flex flex-col gap-3">
                        <p className="max-w-[320px] text-[20px] font-medium leading-7 text-[#0b0b0b] lg:text-[24px] lg:leading-[28px] lg:tracking-[-0.03em]">
                          {tier.title}
                        </p>
                        <p className="text-[15px] leading-6 text-[#535353] lg:text-[16px]">
                          {tier.desc}
                        </p>
                      </div>
                    </div>
                    <ul className="flex flex-col gap-2 pt-5">
                      {tier.checklist.map((item) => (
                        <li key={item} className="flex items-center gap-3">
                          <img decoding="async" src={tier.checkIcon} alt="" className="size-6 shrink-0" />
                          <span className="text-[15px] leading-6 text-[#0b0b0b] lg:text-[16px]">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex shrink-0 items-stretch p-2 lg:w-[46%] xl:w-[560px]">
                    <div
                      className="relative flex w-full flex-1 flex-col items-center justify-center gap-[27px] overflow-hidden rounded-[8px] px-4 py-8 sm:px-8 sm:py-10"
                      style={{ backgroundColor: tier.panelBg }}
                    >
                      <PanelDecoration variant={tier.variant} />
                    <MobilePanelDecoration variant={tier.variant} />
                      {tier.stages.map((s) => (
                        <div
                          key={s.label}
                          className="relative z-10 flex w-[438px] max-w-full items-start gap-5 rounded-[12px] bg-white p-5 shadow-[0px_14px_7px_rgba(0,0,0,0.02),0px_3px_4px_rgba(0,0,0,0.02)]"
                        >
                          <div className="flex flex-1 flex-col gap-1">
                            <p className="text-[16px] font-medium leading-[1.2] tracking-[-0.02em]" style={{ color: tier.stageColor }}>
                              {s.label}
                            </p>
                            <p className="text-[14px] leading-5 text-[#535353]">
                              {s.range}
                            </p>
                          </div>
                          <span className="flex shrink-0 items-center gap-1 rounded-[8px] bg-[#ffd91f]/20 px-2 py-1.5">
                            <img decoding="async" src="/assets/programs/icon-star.svg" alt="" className="size-5" />
                            <span className="text-[12px] font-semibold leading-3 text-[#00063d]">
                              {s.rating}
                            </span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <p className="mx-auto max-w-[330px] px-2 text-center font-hand text-[15px] leading-[18px] text-[#0b0b0b] lg:max-w-[1120px] lg:px-0 lg:text-[16px] lg:leading-5">
                &ldquo;Every semester is a milestone. Every milestone brings you closer to the player
                you aspire to be.&rdquo;
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
