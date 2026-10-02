import Reveal from "@/lib/Reveal";
import LeadCTA from "../LeadCTA";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "Program Page" hero (node 5990:10448).

   Heading box, then the chessboard band: file letters above and below, the
   browser-framed dashboard, Cheeku with his diploma and the orange blob.
   The band is the design's own artwork (exported from the frame), so every
   square, letter and overlap lands exactly where Figma puts it. Desktop and
   mobile use their own exports — the mobile frame drops the letters, the
   mascot and the blob.

   Rank numbers sit OUTSIDE the column, in the page gutter, 1→8 down the left
   and 8→1 down the right, one per 80px board row. */

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";
const SHEEN_WHITE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#fff,#fff)";

/* The exported band is 1280 × 689: a 24px letter row, 8 × 80px board rows,
   then a 25px letter row. Percentages keep the rules and ranks locked to it. */
const BAND_H = 689;
const TOP_ROW = 24;

function Ranks({ side }: { side: "left" | "right" }) {
  const ranks = side === "left" ? [1, 2, 3, 4, 5, 6, 7, 8] : [8, 7, 6, 5, 4, 3, 2, 1];
  return (
    <div
      aria-hidden
      className={`absolute hidden flex-col text-[15px] font-medium text-[#d3d3d3] lg:flex ${
        side === "left" ? "-left-[18px]" : "-right-[18px]"
      }`}
      style={{ top: `${(TOP_ROW / BAND_H) * 100}%`, height: `${(640 / BAND_H) * 100}%` }}
    >
      {ranks.map((r) => (
        <span key={r} className="flex flex-1 items-center">
          {r}
        </span>
      ))}
    </div>
  );
}

export default function ProgramHero() {
  return (
    <section id="top" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} mobileGutter />

      <Container className="relative" mobileGutter>
        <Reveal className="flex w-full flex-col items-center gap-5 px-2 pb-6 pt-12 text-center lg:pb-9 lg:pt-20">
          <SectionEyebrow tone="purple">ChessCurve Programs</SectionEyebrow>

          <h1 className="w-full max-w-[624px] text-[38px] font-medium leading-[46px] tracking-[-0.03em] text-[#0b0b0b] lg:text-heading-xlarge lg:leading-[70px]">
            From First Move to
            <SerifAccent className="pb-[0.14em] -mb-[0.14em]">Grandmaster</SerifAccent>
          </h1>

          <p className="w-full max-w-[500px] text-body-base text-[#404040] lg:max-w-[512px] lg:text-body-medium">
            A complete academic pathway in chess, with semester-based learning, AI-powered insights,
            expert coaching, assessments, and real milestones.
          </p>

          <div className="flex w-full flex-col items-stretch gap-3 pt-5 sm:w-auto sm:flex-row sm:items-center lg:pt-3">
            <LeadCTA
              plan="program-hero"
              className="rounded-[10px] border border-white/[0.12] px-5 py-3 text-center text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99] lg:text-[18px] lg:leading-[26px]"
              style={{ backgroundImage: SHEEN_ORANGE }}
            >
              Start your free sessions
            </LeadCTA>
            <a
              href="#journey"
              className="rounded-[10px] border border-[#cccdd8] px-5 py-3 text-center text-[16px] font-semibold leading-6 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-transform hover:scale-[1.02] active:scale-[0.99] lg:text-[18px] lg:leading-[26px]"
              style={{ backgroundImage: SHEEN_WHITE }}
            >
              Explore the programs
            </a>
          </div>
        </Reveal>
      </Container>

      {/* Chessboard band — full-bleed hairlines at the board's top and bottom
         edges, the design's artwork inside the column. */}
      <div className="relative hidden md:block">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 z-10 h-px bg-[#e6e6e6]"
          style={{ top: `${(TOP_ROW / BAND_H) * 100}%` }}
        />
        <span aria-hidden className="pointer-events-none absolute inset-x-0 z-10 bottom-0 h-px bg-[#e6e6e6]" />
        <PageGrid chessboard={false} mobileGutter />
        <Container className="relative" mobileGutter>
          <div className="relative">
            <Ranks side="left" />
            <Ranks side="right" />
            <img decoding="async"
              src="/assets/program/hero-band.webp"
              alt="The ChessCurve student dashboard on the Graduation tab, with Cheeku the mascot holding his diploma"
              width={1280}
              height={BAND_H}
              className="block h-auto w-full"
            />
          </div>
        </Container>
        {/* column rails redrawn above the band artwork, which otherwise hides them */}
        <PageGrid chessboard={false} className="z-10" mobileGutter />
      </div>

      {/* phone: the mobile frame's own band — board and dashboard only */}
      <div className="relative md:hidden">
        <span aria-hidden className="pointer-events-none absolute inset-x-0 z-10 top-0 h-px bg-[#e6e6e6]" />
        <span aria-hidden className="pointer-events-none absolute inset-x-0 z-10 bottom-0 h-px bg-[#e6e6e6]" />
        <PageGrid chessboard={false} mobileGutter />
        <Container className="relative" mobileGutter>
          <img decoding="async"
            src="/assets/program/hero-band-mobile.webp"
            alt="The ChessCurve student dashboard on the Graduation tab"
            width={359}
            height={221}
            className="block h-auto w-full"
          />
        </Container>
        {/* column rails redrawn above the band artwork, which otherwise hides them */}
        <PageGrid chessboard={false} className="z-10" mobileGutter />
      </div>
    </section>
  );
}
