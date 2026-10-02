import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import LeadCTA from "../LeadCTA";
import { Container } from "../ui";

/* Figma "Scholarship" — desktop 5671:106436 (1512 × 540), mobile 5671:106148.
   A pale peach (#fff3eb) inset panel: content column on the left (pad 80/64,
   608 wide) with a 48px two-tone headline, the graduate illustration filling
   the right.

   This node replaced the older 891:4180 design: deeper #ffe0cc panel, a 40px
   headline in the legacy navy, and the founder-quote sub-copy. The redesign
   is on #fff3eb, 48/54 #0b0b0b, and the "Ask our team" line. The secondary
   "Check Guild" button from the Figma node is intentionally omitted (user
   request, 2026-09-09). */

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

const SHEEN_WHITE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#fff,#fff)";

/* /program uses the other variant of this panel: the orange serif accent and
   the secondary "Check Guild" button. The landing page keeps its defaults. */
export default function Scholarship({
  accent = "black",
  showGuide = false,
}: {
  accent?: "black" | "orange";
  showGuide?: boolean;
}) {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <Reveal className="flex flex-col items-center gap-6 overflow-hidden bg-[#fff3eb] md:flex-row md:gap-0">
            <div
              className={`flex w-full max-w-[768px] flex-col items-center gap-5 p-6 text-center sm:p-10 md:w-[608px] md:max-w-none md:shrink-0 md:items-start md:px-16 md:py-20 md:text-left ${
                showGuide ? "max-sm:pt-[42px]" : ""
              }`}
            >
              <SectionEyebrow tone="purple" className={showGuide ? "max-lg:text-[14px] max-lg:leading-[18px]" : ""}>
                Scholarship
              </SectionEyebrow>

              <div className={`flex flex-col items-center md:items-start ${showGuide ? "gap-2 lg:gap-4" : "gap-4"}`}>
                <h2 className="flex flex-col text-[32px] font-medium leading-[38px] tracking-[-0.03em] text-[#0b0b0b] md:items-start lg:text-heading-large lg:leading-[54px]">
                  <span>Need Financial</span>
                  {/* Figma (5671:106436) keeps the serif accent BLACK — both
                     headline spans are gray/1000; the orange gradient here was
                     carried over from other sections' accents. */}
                  <span
                    className={`italic tracking-[-0.02em] ${
                      accent === "orange"
                        ? "bg-[linear-gradient(100deg,#ff8633_5%,#ff6800_96%)] bg-clip-text pb-[0.14em] -mb-[0.14em] text-transparent"
                        : "text-[#0b0b0b]"
                    }`}
                    style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                  >
                    Assistance?
                  </span>
                </h2>
                <p className="max-w-[440px] text-body-base text-[#404040] lg:text-body-medium">
                  We reserve seats every semester for exceptional students on our Scholarship
                  Program. Ask our team — no child should miss chess.
                </p>
              </div>

              {/* with the guide button (the /program variant) the pair stacks full-width
                 on phones, as in the mobile frame */}
              <div
                className={`flex items-center justify-center gap-3 pt-3 md:justify-start ${
                  showGuide ? "w-full flex-col items-stretch sm:w-auto sm:flex-row sm:items-center" : "flex-wrap"
                }`}
              >
                <LeadCTA
                  plan="scholarship"
                  className="rounded-[10px] border border-white/[0.12] px-4 py-3 text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99]"
                  style={{ backgroundImage: SHEEN_ORANGE }}
                >
                  Apply for Scholarship
                </LeadCTA>
                {showGuide && (
                  <LeadCTA
                    plan="scholarship-guide"
                    className="rounded-[10px] border border-[#cccdd8] px-4 py-3 text-[16px] font-semibold leading-6 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-transform hover:scale-[1.02] active:scale-[0.99]"
                    style={{ backgroundImage: SHEEN_WHITE }}
                  >
                    Check Guild
                  </LeadCTA>
                )}
              </div>
            </div>

            {/* `flex-1` only from md, where the panel is a row. In the mobile
               column layout flex-basis:0% overrides h-[300px] on the main axis
               and the box collapsed to nothing, hiding the illustration. */}
            {/* TRANSPARENT export (Figma's own) so the #fff3eb panel is the one
               and only background — the old PNG had #feeee0 baked in, giving
               the section two mismatched peaches. Desktop placement is the
               node's: 684 × 547 at left 50%-11px, top -4 in the 508 box. */}
            <div
              className={`relative w-full overflow-hidden md:h-[508px] md:flex-1 ${showGuide ? "h-[300px] max-sm:mt-[14px] max-sm:h-[267px]" : "h-[300px]"}`}
            >
              <img decoding="async"
                src="/assets/scholarship/graduate-transparent.webp"
                alt="ChessCurve scholarship award"
                className={`absolute left-1/2 top-1/2 h-[360px] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 object-contain md:top-[-4px] md:left-[calc(50%-11px)] md:h-[547px] md:w-[684px] md:translate-y-0 ${
                  showGuide ? "max-sm:top-[-16px] max-sm:h-[319px] max-sm:translate-y-0" : ""
                }`}
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
