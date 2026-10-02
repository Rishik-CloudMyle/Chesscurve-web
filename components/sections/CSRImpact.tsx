import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SectionEyebrow from "../SectionEyebrow";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "Foundation" — desktop 5675:13059, mobile 5675:14556. A mint inset
   panel: the cap-pill eyebrow, a two-tone headline with a green serif accent,
   three stat blocks, and the community illustration.

   This section was clipping badly at 390px. The headline was a flat 48px with
   `whitespace-nowrap` inside `px-10` on an `overflow-hidden` panel — a ~262px
   box holding ~280px of text that was forbidden from wrapping, so it was cut
   off. It now uses SectionHeading's responsive 32/38 → 48/54 and wraps.

   The stats are Figma's `slot` on the heading box: full-width stacked cards on
   mobile (310 x 94, 32/38 values), a centred row from lg.

   Rendered by /about (defaults) and /why-chesscurve (`whyCopy`). */

// fills per Figma node 5675:13059: sky-blue/500, yellow/500, pink/500
const STATS = [
  { value: "5", label: "Trees planted", bg: "#1c85db" },
  { value: "50", label: "Meals donated", bg: "#fb9d05" },
  { value: "2", label: "Children sponsored", bg: "#fc38a4" },
];

export default function CSRImpact({
  whyCopy = false,
}: {
  /** /why-chesscurve only: that frame's "Education with Purpose" copy (green
      sans accent), 80px top padding and 48/54 stat values. /about keeps the
      defaults. */
  whyCopy?: boolean;
} = {}) {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          {/* Panel fill per node 5675:13059: 40% white over #adedcb → #cef4e0.
             The eyebrow is the standard ORANGE badge pill (white 15px label,
             #f97316 ring) — the old white cap-icon pill was a previous design.
             "Purpose." is the green serif accent, per the design export the
             client shared (the node metadata claims white — the export wins). */}
          <div className={`flex flex-col items-center gap-10 overflow-hidden bg-[#cef4e0] px-4 pt-12 lg:gap-14 lg:px-4 ${whyCopy ? "lg:pt-20" : "lg:pt-16"}`}>
            <Reveal className="w-full">
              <SectionHeading
                eyebrow={<SectionEyebrow tone="orange">{whyCopy ? "Education with Purpose" : "ChessCurve Foundation"}</SectionEyebrow>}
                title={
                  whyCopy ? (
                    <>
                      Learning That Creates <span className="text-[#1eab71]">Impact Beyond the Board.</span>
                    </>
                  ) : (
                    <>
                      Learning with <SerifAccent tone="green">Purpose.</SerifAccent>
                    </>
                  )
                }
                description={
                  whyCopy
                    ? "ChessCurve believes education should create positive change beyond its students."
                    : "A portion of every fee goes toward real social impact. When you choose ChessCurve, you're helping build a better future for many."
                }
                slot={
                  /* Figma "Content" (5675:10591): gap-24, items-start,
                     justify-center, pt-20 at every width — cards hug their
                     content (px-48 py-12, rounded-24, hard #0b0b0b offset
                     shadow) instead of a fixed 240px grid. Mobile keeps the
                     full-width stack per the mobile frame. */
                  <div className="flex w-full flex-col items-center gap-6 pt-5 lg:flex-row lg:items-start lg:justify-center">
                    {STATS.map((s) => (
                      <div
                        key={s.label}
                        className="flex w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-[24px] px-12 py-3 text-white shadow-[0px_3px_0px_4px_#0b0b0b] lg:w-auto"
                        style={{ backgroundColor: s.bg }}
                      >
                        <p className="font-serif text-[32px] italic leading-[38px] tracking-[-0.03em] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.44px]">
                          {s.value}
                        </p>
                        <p className="text-[15px] leading-6 lg:text-body-base">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>
                }
              />
            </Reveal>

            {/* The illustration export is TRANSPARENT (Figma image 2577) — the
               green behind it is the panel itself, so panel and artwork can
               never drift apart again. The top strip is Figma's
               Rectangle 240648728: a #cef4e0 → transparent fade over the
               first ~100px (15% of the 670 block), done in CSS. */}
            <Reveal delay={0.15} className="relative w-full">
              <img decoding="async"
                src="/assets/csr/illustration-mint.webp"
                alt="ChessCurve Foundation kids celebrating together on a globe"
                loading="lazy"
                className="w-full"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-[15%]"
                style={{ backgroundImage: "linear-gradient(180deg,#cef4e0 0%,rgba(206,244,224,0) 100%)" }}
              />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
