import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import { Container } from "../ui";

/* Figma "About us" / "Programs Sections" (node 5671:116393) — despite the
   layer name this is Vision + Mission: two white cards on a #f5f5f5 panel,
   then the orange "WE BELIEVE" pull-quote (Figma's layer misspells it
   "BELIVE" — corrected here per the user), with chess-piece art standing on the
   panel's bottom-left and bottom-right corners.

   The panel is the 1280 row inset 16px a side (1248 wide), i.e. the `p-4`
   inset-panel pattern the other About sections already use. The previous
   version had no panel at all — it painted a faded chessboard straight onto
   the section — and floated the pieces inline beside the quote at ~50px wide. */

const CARDS = [
  {
    icon: "/assets/about/icon-vision.svg",
    // the vision glyph doesn't fill its 64px frame; Figma insets it
    iconStyle: { top: "16.6%", right: "4.17%", bottom: "14.58%", left: "4.17%" },
    label: "OUR VISION",
    labelColor: "#9c33ff",
    title: "Build the world's leading Digital Chess University",
    body: "Where every child has a clear path to learn, grow, and achieve their chess dreams.",
  },
  {
    icon: "/assets/about/icon-mission.svg",
    iconStyle: { inset: 0 },
    label: "OUR MISSION",
    labelColor: "#ec1380",
    title: "Provide clear, measurable, and accessible chess lessons.",
    body: "Expert coaching, innovative tech, and a top curriculum make learning accessible.",
  },
];

/* Figma stacks five shadows here, the top two fully transparent — dropped, as
   SectionEyebrow already does for the same recipe. */
const CARD_SHADOW =
  "shadow-[0px_48px_29px_rgba(0,0,0,0.01),0px_21px_21px_rgba(0,0,0,0.02),0px_5px_12px_rgba(0,0,0,0.02)]";

export default function VisionMission() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="relative flex w-full flex-col items-center gap-10 overflow-hidden bg-[#f5f5f5] px-2 py-12 lg:gap-14 lg:px-4 lg:py-20">
            {/* Chess pieces stand on the panel floor at both corners, 160px
               wide, clipped by the panel's own overflow. */}
            <img decoding="async"
              src="/assets/about/vision-pieces-left.png"
              alt=""
              aria-hidden
              className="pointer-events-none absolute bottom-0 left-0 hidden lg:block lg:w-[160px]"
            />
            <img decoding="async"
              src="/assets/about/vision-pieces-right.png"
              alt=""
              aria-hidden
              className="pointer-events-none absolute bottom-0 right-0 hidden lg:block lg:w-[160px]"
            />

            <Reveal
              stagger
              className="relative flex w-full flex-col items-stretch justify-center gap-6 sm:flex-row sm:items-start"
            >
              {CARDS.map((c) => (
                <div
                  key={c.label}
                  className={`flex min-w-0 flex-1 flex-col gap-10 overflow-hidden rounded-2xl border border-[#e6e6e6] bg-white p-6 sm:max-w-[356px] lg:gap-[120px] lg:p-8 ${CARD_SHADOW}`}
                >
                  <div className="relative size-16 shrink-0 overflow-hidden">
                    {/* the inset lands on a wrapper, not the <img>: a replaced
                       element with width:auto ignores the opposing offset, so
                       insetting the image directly would not stretch it */}
                    <div className="absolute" style={c.iconStyle}>
                      <img decoding="async" src={c.icon} alt="" className="block h-full w-full" />
                    </div>
                  </div>
                  <div className="flex flex-col gap-5">
                    <p
                      className="text-body-2xsmall-cap font-semibold uppercase"
                      style={{ color: c.labelColor }}
                    >
                      {c.label}
                    </p>
                    <div className="flex flex-col gap-3">
                      <p className="text-heading-xsmall font-medium text-[#0b0b0b]">{c.title}</p>
                      <p className="text-body-base text-[#535353]">{c.body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.1} className="relative w-full">
              <SectionHeading
                tone="orange"
                eyebrow="WE BELIEVE"
                titleClassName="text-[26px] leading-[32px] tracking-[-0.03em] lg:text-heading-small lg:leading-9"
                title={
                  <>
                    &ldquo;Chess is more than a game. It&apos;s a way to build sharper minds,
                    stronger character, and better decision-makers.&rdquo;
                  </>
                }
              />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
