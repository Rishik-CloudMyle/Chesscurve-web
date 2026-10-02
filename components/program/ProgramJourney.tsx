import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";
import { CHESSBOARD_FIGMA_LIGHT } from "@/lib/patterns";
import { PanelDecoration } from "../sections/Programs";

/* Figma "Choose Your Chess Journey".

   Two bands: the heading box on the plain page ground, then the two program
   cards on a chessboard band (24px in from the rails). Each card is the
   landing Programs card — a copy column (40px padding) beside a 544px tinted
   stage panel inset 8px, with the landing page's grained star/blob shapes —
   plus this page's stats strip and "Built for" chips, each block split by a
   hairline. Post Graduation mirrors (panel on the left) on desktop; on mobile
   both cards run copy first, panel second. */

const TIERS = [
  {
    variant: "purple" as const,
    badgeBg: "#9c33ff",
    badgeIcon: "/assets/programs/icon-purple-badge.svg",
    badgeIconInset: "0 -16.67% -51.67% -16.67%",
    badgeLabel: "GRADUATION",
    badgeColor: "#9c33ff",
    panelBg: "#e6d0ff",
    stageColor: "#0b0b0b",
    title: (
      <>
        Build a strong foundation.
        <br />
        Graduate with confidence.
      </>
    ),
    desc: "A 6-semester structured program designed to take students through a clear progression from beginner to advanced chess.",
    stats: [
      { value: "6", label: "Total semesters" },
      { value: "24", label: "Chapters each semester" },
      { value: "18", label: "Mid-semester exams" },
      { value: "6", label: "Final exams for graduation" },
    ],
    builtFor: [
      { label: "New chess players", tone: "pink" },
      { label: "Beginners", tone: "purple" },
      { label: "Intermediate players", tone: "orange" },
      { label: "Advanced players", tone: "blue" },
      { label: "Experienced players", tone: "green" },
      { label: "Rated players", tone: "amber" },
    ],
    stages: [
      { label: "Stage: Foundation", range: "Semester 1-2", rating: "500-1000" },
      { label: "Stage: Development", range: "Semester 3-4", rating: "1000-1600" },
      { label: "Stage: Advanced", range: "Semester 5-6", rating: "1600-2100" },
    ],
    reversed: false,
  },
  {
    variant: "pink" as const,
    badgeBg: "#ec1380",
    badgeIcon: "/assets/programs/icon-pink-badge.svg",
    badgeIconInset: "0 -8.83% -50.36% -8.79%",
    badgeLabel: "POST GRADUATION",
    badgeColor: "#ec1380",
    panelBg: "#fee5f5",
    stageColor: "#00063d",
    title: <>For players ready to go further.</>,
    desc: "A 4-semester advanced program for experienced and rated players who want serious competitive preparation.",
    stats: [
      { value: "4", label: "Total semesters" },
      { value: "24", label: "Chapters each semester" },
      { value: "12", label: "Mid-semester exams" },
      { value: "4", label: "Final exams for graduation" },
    ],
    builtFor: [
      { label: "Experienced players", tone: "purple" },
      { label: "Competitive preparation", tone: "blue" },
      { label: "Advanced chess development", tone: "pink" },
      { label: "Rated players", tone: "orange" },
      { label: "Path toward CM • FM • IM • GM", tone: "green" },
    ],
    stages: [
      { label: "Stage: Mastery", range: "Semester 1-2", rating: "2100-2400" },
      { label: "Stage: Elite", range: "Semester 3-4", rating: "2400+" },
    ],
    reversed: true,
  },
];

/* Chip fills sampled from the frame (the About hero's chip palette plus a
   green and an amber). */
const CHIP: Record<string, { bg: string; fg: string }> = {
  pink: { bg: "#fef1f9", fg: "#ec1380" },
  purple: { bg: "#f9f4ff", fg: "#9c33ff" },
  orange: { bg: "#fff8ec", fg: "#ff6800" },
  blue: { bg: "#eef2ff", fg: "#1b38f5" },
  green: { bg: "#edfcf4", fg: "#118a5b" },
  amber: { bg: "#fffbea", fg: "#de7501" },
};

/* Stats cell fills: desktop is one row (white, grey, white, grey); the
   mobile 2 × 2 grid keeps a checkerboard (white, grey / grey, white). */
const CELL = ["bg-white", "bg-[#f5f5f5]", "bg-[#f5f5f5] sm:bg-white", "bg-white sm:bg-[#f5f5f5]"];

export default function ProgramJourney() {
  return (
    <>
      {/* heading band */}
      <section id="journey" className="relative bg-[#fcfcfc]">
        <PageGrid chessboard={false} bottomRule mobileGutter />
        <Container className="relative" mobileGutter>
          <Reveal className="pb-10 pt-12 lg:pb-[60px] lg:pt-24">
            <SectionHeading
                descriptionClassName="tracking-[-0.01em]"
                eyebrowClassName="max-lg:text-[14px] max-lg:leading-[18px]"
              tone="blue"
              eyebrow="Choose Your Chess Journey"
              title={
                <>
                  Two Structured Programs.
                  <SerifAccent className="pb-[0.14em] -mb-[0.14em]">One Clear Journey.</SerifAccent>
                </>
              }
              description="Graduation lays the foundation for advanced play, while Post-Graduation turns it into competitive strength—two linked stages of the ChessCurve system."
            />
          </Reveal>
        </Container>
      </section>

      {/* cards on the chessboard band */}
      <section className="relative bg-[#fcfcfc]">
        <PageGrid bottomRule mobileGutter compactMobile pattern={CHESSBOARD_FIGMA_LIGHT} patternPosition="left top" />
        {/* the chessboard paints over PageGrid's own bottom rule inside the column — redraw it on top */}
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px bg-[#e6e6e6]" />
        <Container className="relative" mobileGutter>
          <div className="flex flex-col gap-3 p-3 lg:gap-8 lg:px-6 lg:py-6">
            {TIERS.map((tier) => (
              <Reveal
                key={tier.badgeLabel}
                className={`flex w-full overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white max-lg:flex-col ${
                  tier.reversed ? "lg:flex-row-reverse" : "lg:flex-row"
                }`}
              >
                {/* Copy column */}
                <div className="flex min-w-0 flex-1 flex-col p-5 text-left sm:p-10">
                  <span className="inline-flex w-fit items-center gap-2 rounded-[120px] border border-[#e6e6e6] bg-white py-1.5 pl-1.5 pr-3 drop-shadow-[0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
                    <span
                      className="relative size-7 shrink-0 overflow-hidden rounded-[150px] border border-[#0b0b0b] shadow-[0px_1.4px_0px_0px_#0b0b0b]"
                      style={{ backgroundColor: tier.badgeBg }}
                    >
                      <span className="absolute left-1/2 top-1/2 size-[17.5px] -translate-x-1/2 -translate-y-1/2">
                        <span className="absolute" style={{ inset: tier.badgeIconInset }}>
                          <img decoding="async" src={tier.badgeIcon} alt="" className="block size-full max-w-none" />
                        </span>
                      </span>
                    </span>
                    <span className="text-[12px] font-semibold leading-3" style={{ color: tier.badgeColor }}>
                      {tier.badgeLabel}
                    </span>
                  </span>

                  <h3 className="mt-5 max-w-[320px] text-[20px] font-medium leading-7 tracking-[-0.03em] text-[#0b0b0b] lg:mt-[22px] lg:text-[24px] lg:leading-[28px]">
                    {tier.title}
                  </h3>
                  <p className="mt-3 max-w-[480px] text-[15px] leading-6 text-[#535353] lg:text-[16px]">{tier.desc}</p>

                  <div className="my-5 h-px w-full bg-[#ececec] lg:my-8" />

                  <p className="text-[12px] font-medium uppercase leading-3 text-[#535353] lg:leading-4">Include in graduation:</p>
                  <div className="mt-4 lg:mt-3 grid grid-cols-2 overflow-hidden rounded-[16px] border border-[#e6e6e6] sm:grid-cols-4 lg:rounded-[12px]">
                    {tier.stats.map((st, i) => (
                      <div key={st.label} className={`flex flex-col gap-2 p-6 ${CELL[i]}`}>
                        <span className="text-[20px] font-medium leading-7 tracking-[-0.03em] text-[#0b0b0b] lg:text-[24px] lg:font-normal">{st.value}</span>
                        <span className="text-[14px] leading-[18px] text-[#404040] lg:leading-5">{st.label}</span>
                      </div>
                    ))}
                  </div>

                  <div className="my-5 h-px w-full bg-[#ececec] lg:my-8" />

                  <p className="text-[12px] font-medium uppercase leading-3 text-[#535353] lg:leading-4">Built for:</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {tier.builtFor.map((b) => (
                      <span
                        key={b.label}
                        className="rounded-[10px] px-3 py-1.5 text-[14px] font-medium leading-[18px] lg:font-normal lg:leading-5"
                        style={{ backgroundColor: CHIP[b.tone].bg, color: CHIP[b.tone].fg }}
                      >
                        {b.label}
                      </span>
                    ))}
                  </div>
                </div>

                {/* phones/tablets: the mobile frame's own stage panel (cards + shapes as drawn) */}
                <div className="p-2 lg:hidden">
                  <div className="relative h-[293px] overflow-hidden rounded-[8px]" style={{ backgroundColor: tier.panelBg }}>
                    <img decoding="async"
                      src={tier.variant === "purple" ? "/assets/program/m-stages-graduation.webp" : "/assets/program/m-stages-post.webp"}
                      alt={tier.stages.map((s) => `${s.label}, ${s.range}, rating ${s.rating}`).join("; ")}
                      className={
                        tier.variant === "purple"
                          ? "absolute left-0 top-0 h-full w-full object-cover object-left-top"
                          : "absolute left-1/2 top-[calc(50%+0.5px)] h-[320px] w-[332px] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover"
                      }
                    />
                  </div>
                </div>

                {/* Tinted stage panel with the grained star / blob shapes */}
                <div className="hidden shrink-0 items-stretch p-2 lg:flex lg:w-[520px] xl:w-[560px]">
                  <div
                    className="relative flex min-h-[280px] w-full flex-1 flex-col items-center justify-center gap-4 overflow-hidden rounded-[8px] px-4 py-8 sm:px-8 lg:gap-6"
                    style={{ backgroundColor: tier.panelBg }}
                  >
                    <PanelDecoration variant={tier.variant} starCorner />
                    {tier.stages.map((s) => (
                      <div
                        key={s.label}
                        className="relative z-10 flex w-[430px] max-w-full items-start gap-5 rounded-[12px] bg-white p-3 shadow-[0px_14px_7px_rgba(0,0,0,0.02),0px_3px_4px_rgba(0,0,0,0.02)] lg:p-5"
                      >
                        <div className="flex flex-1 flex-col gap-1">
                          <p
                            className="text-[12px] font-medium leading-[1.2] tracking-[-0.02em] lg:text-[16px]"
                            style={{ color: tier.stageColor }}
                          >
                            {s.label}
                          </p>
                          <p className="text-[10px] leading-4 text-[#535353] lg:text-[14px] lg:leading-5">{s.range}</p>
                        </div>
                        <span className="flex shrink-0 items-center gap-1 rounded-[8px] bg-[#ffd91f]/20 px-1.5 py-1 lg:px-2 lg:py-1.5">
                          <img decoding="async" src="/assets/programs/icon-star.svg" alt="" className="size-3.5 lg:size-5" />
                          <span className="text-[10px] font-semibold leading-3 text-[#00063d] lg:text-[12px]">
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
        </Container>
      </section>
    </>
  );
}
