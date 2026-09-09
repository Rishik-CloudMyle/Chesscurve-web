import Reveal from "@/lib/Reveal";
import { CHESSBOARD_FIGMA_LIGHT } from "@/lib/patterns";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "About us" / "Hero Section" — desktop 5671:107566, mobile 5675:13344.

   The heading box (64px desktop / 38px mobile) carries a rule + three chips in
   its slot, then a video still sits on a chessboard band.

   Mobile is NOT just a narrower desktop here. Two things change:
   - the still is 342 x 180 rather than 1232 x 600, and
   - the founder quote is a separate WHITE card BELOW the still, not the dark
     translucent panel overlaid on it.
   Keeping the desktop overlay at 390px put a ~154px quote inside a ~167px box:
   it was clipped at the top and completely covered the play button. */

const CHIPS = [
  { label: "Ages 5+", bg: "#f9f4ff", color: "#9c33ff" },
  { label: "Beginner to Advanced", bg: "#fff8ec", color: "#ff6800" },
  { label: "All Skill Levels", bg: "#eef2ff", color: "#1b38f5" },
];

const QUOTE =
  "“We transform chess from a casual class into a clear academic journey, where students don’t just attend lessons. They learn, progress, compete, and graduate.”";

export default function AboutHero() {
  return (
    <section id="top" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} topRule bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="flex w-full flex-col items-center gap-12 pt-12 lg:gap-16 lg:pt-20">
          <Reveal className="w-full">
            <SectionHeading
              tone="purple"
              eyebrow="About ChessCurve"
              titleClassName="text-[38px] leading-[46px] tracking-[-0.03em] lg:text-heading-xlarge lg:leading-[70px]"
              title={
                <>
                  The World&rsquo;s First{" "}
                  <SerifAccent block={false}>Digital Chess University.</SerifAccent>
                </>
              }
              description="ChessCurve sets a new chess education standard with structured learning, expert coaching, advanced tech, and AI insights in one platform."
              slot={
                <div className="flex flex-col items-center gap-5">
                  <img
                    src="/assets/about/separator-rule.svg"
                    alt=""
                    aria-hidden
                    className="h-4 w-[160px]"
                  />
                  <div className="flex flex-wrap items-center justify-center gap-2">
                    {CHIPS.map((c) => (
                      <span
                        key={c.label}
                        className="inline-flex items-center justify-center rounded-[10px] px-3 py-1.5 text-body-xsmall font-medium"
                        style={{ backgroundColor: c.bg, color: c.color }}
                      >
                        {c.label}
                      </span>
                    ))}
                  </div>
                </div>
              }
            />
          </Reveal>

          {/* media block — the board is a sibling of the Reveal, never a child,
             so it doesn't animate in with the content */}
          <div className="relative flex w-full flex-col gap-3 p-4 lg:gap-6 lg:p-6">
            {/* Band backdrop, Figma node 5671:116181's parent: the checker fills
               the WHOLE band (the card's 24px margins show pattern on all four
               sides — it used to start 24px down, leaving the top margin
               blank), sized to the block itself rather than a fixed 686px that
               overshot the 648px band. Rules top/bottom and the two column
               rails are re-drawn ABOVE the opaque board plane, which otherwise
               paints over PageGrid's rails (same fix as ChessBoardBand/FAQ). */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div
                className="absolute inset-0"
                style={{
                  backgroundColor: "#ffffff",
                  backgroundImage: CHESSBOARD_FIGMA_LIGHT,
                  backgroundSize: "160px 160px",
                  backgroundPosition: "left top",
                }}
              />
              <span className="absolute inset-x-0 top-0 h-px bg-[#e6e6e6]" />
              <span className="absolute inset-x-0 bottom-0 h-px bg-[#e6e6e6]" />
              <span className="absolute inset-y-0 left-0 w-px bg-[#e6e6e6]" />
              <span className="absolute inset-y-0 right-0 w-px bg-[#e6e6e6]" />
            </div>

            <Reveal delay={0.1} className="relative w-full">
              <div className="relative w-full overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white">
                <div className="relative aspect-[342/180] w-full lg:aspect-[1232/600]">
                  <img
                    src="/assets/about/hero-video-still.webp"
                    alt="A student playing chess at a laptop during a ChessCurve session"
                    className="absolute inset-0 h-full w-full object-cover"
                  />

                  <button
                    type="button"
                    aria-label="Play the ChessCurve introduction"
                    className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center rounded-[120px] border border-white/[0.12] p-3 shadow-[0px_24px_14px_rgba(0,0,0,0.05),0px_11px_11px_rgba(0,0,0,0.09),0px_3px_6px_rgba(0,0,0,0.1)] transition-transform hover:scale-105 active:scale-95 sm:p-4 lg:p-5"
                    style={{
                      backgroundImage:
                        "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)",
                    }}
                  >
                    <img src="/assets/about/icon-play.svg" alt="" aria-hidden className="size-6" />
                  </button>

                  {/* desktop: dark translucent panel over the still */}
                  <p className="absolute bottom-10 left-1/2 hidden w-[92%] max-w-[605px] -translate-x-1/2 rounded-[16px] border border-[rgba(26,26,26,0.6)] bg-[rgba(26,26,26,0.7)] px-6 py-4 text-center font-hand text-body-base leading-5 text-white backdrop-blur-[14px] lg:block">
                    {QUOTE}
                  </p>
                </div>
              </div>
            </Reveal>

            {/* mobile: a white card below the still */}
            <Reveal
              delay={0.15}
              className="relative w-full rounded-[16px] border border-[#e6e6e6] bg-white px-6 py-4 text-center lg:hidden"
            >
              <p className="font-hand text-[15px] leading-[18px] text-[#0b0b0b]">{QUOTE}</p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
