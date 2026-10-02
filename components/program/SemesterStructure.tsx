import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "How Does a Semester Work?".

   Heading box on the plain page ground, then three blocks 24px in from the
   rails:
   1. "Every chapter includes" — a flat #f5f5f5 panel with five white cards
      (the design's own icons). On mobile the title and pill stack centred
      and the cards become a sideways-scrolling row.
   2. "Semester Math" — a white card: Cheeku with his cap, the pill, the
      1 = 24 line and the 8 + 8 + 8 tiles, beside the orange panel of three
      chapter blocks.
   3. The final-examination flow — steps 01–04 and 05–07 on arcs around
      Cheeku, each tied to him by a pink elbow connector. Every coordinate is
      measured off the 1230 × 442 desktop card and laid out as a container-
      scaled canvas, so the lines land on the robot at any desktop width;
      below xl it becomes the mobile frame's numbered list. */

const FEATURES = [
  { icon: "/assets/program/icon-class.png", title: "45-minute class", desc: "Live with your coach" },
  { icon: "/assets/program/icon-notes.png", title: "Theory & learning notes", desc: "Written for every chapter" },
  { icon: "/assets/program/icon-homework.png", title: "3-level homework", desc: "Easy · Medium · Hard" },
  { icon: "/assets/program/icon-doubt.png", title: "Doubt clearing", desc: "During & after class" },
  { icon: "/assets/program/icon-ai.png", title: "24/7 AI support", desc: "Whenever a student is stuck" },
];

const BLOCKS = [
  { title: "8 Chapters", range: "Chapters 1–8", exam: "Mid Exam 1", chapters: [1, 2, 3, 4, 5, 6, 7, 8] },
  { title: "Next 8 Chapters", range: "Chapters 9–16", exam: "Mid Exam 2", chapters: [9, 10, 11, 12, 13, 14, 15, 16] },
  { title: "Final 8 Chapters", range: "Chapters 17–24", exam: "Mid Exam 3", chapters: [17, 18, 19, 20, 21, 22, 23, 24] },
];

/* ── exam flow, in desktop-card px (card = 1230 × 442) ─────────────────── */
const W = 1230;
const H = 442;
const cq = (px: number) => `${(px / W) * 100}cqw`;
const pctX = (px: number) => `${(px / W) * 100}%`;
const pctY = (px: number) => `${(px / H) * 100}%`;

type Step = {
  num: string;
  label: string;
  cy: number;
  /** left steps: x where the label ends; right steps: x where it starts */
  labelX: number;
  numX: number;
  /** connector polyline: dot → elbow → tip (the tip points at Cheeku) */
  line: [number, number][];
};

const LEFT: Step[] = [
  { num: "01", label: "Final Semester Examination", cy: 133, labelX: 328, numX: 348, line: [[410, 133], [452, 133], [466, 150]] },
  { num: "02", label: "Hall Ticket Released", cy: 213, labelX: 260, numX: 280, line: [[358, 215], [396, 215], [413, 231]] },
  { num: "03", label: "Exam Slot Booked", cy: 293, labelX: 263, numX: 284, line: [[358, 294], [396, 294], [413, 278]] },
  { num: "04", label: "Semester Examination", cy: 373, labelX: 316, numX: 337, line: [[411, 373], [448, 373], [466, 357]] },
];

const RIGHT: Step[] = [
  { num: "05", label: "Results", cy: 139, labelX: 883, numX: 823, line: [[798, 141], [757, 141], [742, 156]] },
  { num: "06", label: "Complete the Semester", cy: 243, labelX: 909, numX: 850, line: [[823, 243], [785, 243], [770, 227]] },
  { num: "07", label: "Promoted to the Next Semester", cy: 344, labelX: 878, numX: 823, line: [[796, 344], [758, 344], [743, 328]] },
];

const ALL_STEPS = [...LEFT, ...RIGHT];

function ExamFlowDesktop() {
  return (
    <div className="@container relative hidden w-full xl:block" style={{ aspectRatio: `${W} / ${H}` }}>
      <h3
        className="absolute inset-x-0 text-center font-medium text-[#0b0b0b]"
        style={{ top: pctY(34), fontSize: cq(24), lineHeight: cq(30), letterSpacing: "-0.02em" }}
      >
        After chapter 24 — the final semester examination
      </h3>

      <img decoding="async"
        src="/assets/program/exam-bot.webp"
        alt="Cheeku in his graduation cap, holding a diploma"
        className="absolute"
        style={{ left: pctX(407), top: pctY(117), width: pctX(331), filter: "drop-shadow(-3px 9px 21px rgba(0,0,0,0.1)) drop-shadow(-10px 37px 39px rgba(0,0,0,0.09)) drop-shadow(-23px 84px 52px rgba(0,0,0,0.05))" }}
      />

      <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="pointer-events-none absolute inset-0 size-full" fill="none">
        {ALL_STEPS.map((s) => (
          <g key={s.num}>
            <polyline points={s.line.map((p) => p.join(",")).join(" ")} stroke="#ec1380" strokeWidth="1.2" />
            <circle cx={s.line[0][0]} cy={s.line[0][1]} r="2.6" fill="#ec1380" />
          </g>
        ))}
      </svg>

      {LEFT.map((s) => (
        <div key={s.num}>
          <span
            className="absolute -translate-y-1/2 whitespace-nowrap text-right font-medium text-[#0b0b0b]"
            style={{ right: pctX(W - s.labelX), top: pctY(s.cy), fontSize: cq(18), lineHeight: 1.3 }}
          >
            {s.label}
          </span>
          <span
            className="absolute -translate-y-1/2 font-medium text-[#fc38a4]"
            style={{ left: pctX(s.numX), top: pctY(s.cy), fontSize: cq(32), lineHeight: 1 }}
          >
            {s.num}
          </span>
        </div>
      ))}
      {RIGHT.map((s) => (
        <div key={s.num}>
          <span
            className="absolute -translate-y-1/2 font-medium text-[#fc38a4]"
            style={{ left: pctX(s.numX), top: pctY(s.cy), fontSize: cq(32), lineHeight: 1 }}
          >
            {s.num}
          </span>
          <span
            className="absolute -translate-y-1/2 whitespace-nowrap font-medium text-[#0b0b0b]"
            style={{ left: pctX(s.labelX), top: pctY(s.cy), fontSize: cq(18), lineHeight: 1.3 }}
          >
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}

function ExamFlowStacked() {
  const steps = [...LEFT, ...RIGHT];
  return (
    <div className="flex flex-col items-center gap-10 p-4 xl:hidden">
      <h3 className="w-[266px] text-center text-[20px] font-medium leading-7 tracking-[-0.03em] text-[#0b0b0b] sm:w-auto sm:text-[24px]">
        After chapter 24 — the final semester examination
      </h3>
      <img decoding="async"
        src="/assets/program/m-exam-bot.webp"
        alt="Cheeku in his graduation cap, holding a diploma"
        className="h-[165.6px] w-[198.6px] object-cover"
        style={{ filter: "drop-shadow(-3px 9px 21px rgba(0,0,0,0.1)) drop-shadow(-10px 37px 39px rgba(0,0,0,0.09)) drop-shadow(-23px 84px 52px rgba(0,0,0,0.05))" }}
      />
      <ol className="flex flex-col gap-2">
        {steps.map((s) => (
          <li key={s.num} className="flex h-8 items-center gap-[19px]">
            <span className="w-8 shrink-0 text-[20px] font-medium leading-7 tracking-[-0.03em] text-[#fc38a4]">{s.num}</span>
            <span className="whitespace-nowrap text-[15px] font-medium leading-6 text-[#0b0b0b]">{s.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function SemesterStructure() {
  return (
    <>
      {/* heading band */}
      <section className="relative bg-[#fcfcfc]">
        <PageGrid chessboard={false} bottomRule mobileGutter />
        <Container className="relative" mobileGutter>
          <Reveal className="pb-10 pt-12 lg:pb-[60px] lg:pt-20">
            <SectionHeading
                descriptionClassName="tracking-[-0.01em]"
                eyebrowClassName="max-lg:text-[14px] max-lg:leading-[18px]"
              tone="purple"
              eyebrow="How Does a Semester Work?"
              className="max-lg:max-w-[340px]"
              title={
                <>
                  A Semester has a Beginning,{" "}
                  <SerifAccent block={false} className="pb-[0.14em] -mb-[0.14em] lg:block">
                    a Structure and a Finish.
                  </SerifAccent>
                </>
              }
              description="Each semester is divided into 24 chapters."
            />
          </Reveal>
        </Container>
      </section>

      <section className="relative bg-[#fcfcfc]">
        <PageGrid chessboard={false} bottomRule mobileGutter />
        <Container className="relative" mobileGutter>
          <div className="flex flex-col gap-3 px-2 lg:gap-6 lg:px-6">
            {/* 1 ── Every chapter includes */}
            <Reveal className="bg-[#f5f5f5] p-2 lg:px-6 lg:pb-4 lg:pt-5">
              <div className="flex flex-col items-center gap-1 pt-2 lg:flex-row lg:justify-between lg:gap-3 lg:pt-0">
                <p className="text-[20px] font-medium leading-7 tracking-[-0.03em] text-[#0b0b0b] lg:text-[24px] lg:leading-[30px]">
                  Every chapter includes
                </p>
                <span className="rounded-[10px] bg-[#f9f4ff] px-3 py-1.5 text-[14px] font-medium leading-[18px] text-[#9c33ff] lg:rounded-[8px] lg:bg-[#faf5ff] lg:py-1 lg:text-[15px] lg:font-normal lg:leading-6">
                  Repeats for all 24 chapters
                </span>
              </div>

              <div className="mt-3 flex snap-x snap-mandatory items-start gap-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:items-stretch md:grid-cols-5 md:overflow-visible lg:mt-6 lg:gap-6">
                {FEATURES.map((f) => (
                  <div
                    key={f.title}
                    className="flex w-max min-w-[218px] shrink-0 snap-start flex-col items-center gap-3 rounded-[16px] border border-[#e6e6e6] bg-white p-6 text-center md:w-auto md:min-w-0 lg:gap-0 lg:pb-6 lg:pt-7"
                  >
                    <img decoding="async" src={f.icon} alt="" className="size-12 lg:size-14" />
                    <div>
                      <p className="text-[15px] font-medium leading-6 text-[#0b0b0b] max-md:whitespace-nowrap lg:mt-5 lg:text-[16px]">{f.title}</p>
                      <p className="mt-1 text-[14px] leading-[18px] text-[#535353] max-md:whitespace-nowrap lg:leading-5">{f.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* 2 ── Semester math */}
            <Reveal className="flex flex-col gap-3 overflow-hidden rounded-[24px] border border-[#e6e6e6] bg-white p-3 lg:flex-row lg:gap-0 lg:rounded-[20px] lg:p-0">
              <div className="flex flex-col items-center px-2 py-4 text-center lg:flex-1 lg:items-start lg:justify-center lg:px-10 lg:py-10 lg:text-left">
                {/* phones: the mobile frame's own crop of Cheeku (142px box) */}
                <div className="relative size-[142px] overflow-hidden lg:hidden">
                  <img decoding="async"
                    src="/assets/program/graduation-bot.webp"
                    alt="Cheeku holding his graduation cap"
                    className="absolute left-[-11.11%] top-0 h-[108.91%] w-[123.23%] max-w-none"
                  />
                </div>
                <img decoding="async" src="/assets/program/graduation-bot.webp" alt="Cheeku holding his graduation cap" className="hidden lg:ml-4 lg:block lg:w-[132px]" />

                <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-[120px] border border-[#e6e6e6] bg-white py-1.5 pl-1.5 pr-3 drop-shadow-[0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
                  <span className="relative size-7 shrink-0 overflow-hidden rounded-[150px] border border-[#0b0b0b] bg-[#9c33ff] shadow-[0px_1.4px_0px_0px_#0b0b0b]">
                    <span className="absolute left-1/2 top-1/2 size-[17.5px] -translate-x-1/2 -translate-y-1/2">
                      <span className="absolute" style={{ inset: "0 -16.67% -51.67% -16.67%" }}>
                        <img decoding="async" src="/assets/programs/icon-purple-badge.svg" alt="" className="block size-full max-w-none" />
                      </span>
                    </span>
                  </span>
                  <span className="text-[12px] font-semibold leading-3 text-[#9c33ff]">SEMESTER MATH</span>
                </span>

                <h3 className="mt-5 text-[20px] font-medium leading-7 tracking-[-0.03em] text-[#0b0b0b] lg:text-[24px] lg:leading-[30px]">
                  1 Semester = 24 Chapters
                </h3>
                <p className="mt-3 max-w-[420px] text-[15px] leading-6 text-[#535353] lg:text-[16px]">
                  The same academic structure continues through every semester.
                </p>

                <div className="mt-7 flex items-center gap-2 lg:mt-10 lg:gap-4">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="flex items-center gap-2 lg:gap-4">
                      {i > 0 && <img decoding="async" src="/assets/program/icon-plus.svg" alt="" aria-hidden className="size-6 lg:hidden" />}
                      {i > 0 && <span className="hidden text-[30px] font-light leading-none text-[#0b0b0b] lg:inline">+</span>}
                      <span className="flex items-center justify-center rounded-[12px] bg-[#1c85db] px-5 py-1 text-white shadow-[0_3px_0_4px_#0b0b0b] lg:h-[56px] lg:w-[70px] lg:rounded-[10px] lg:border-2 lg:border-[#0b0b0b] lg:p-0 lg:shadow-[0_4px_0_#0b0b0b]">
                        <span className="text-[26px] italic leading-8 tracking-[-0.03em] lg:text-[34px] lg:leading-none lg:tracking-normal" style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}>
                          8
                        </span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:w-[685px] lg:shrink-0 lg:p-3">
                <div className="flex flex-col gap-3 rounded-[20px] border border-white/[0.12] bg-[linear-gradient(180deg,#fe8532_0%,#ff6901_100%)] p-3 lg:gap-6 lg:rounded-[24px] lg:border-0 lg:p-6">
                  {BLOCKS.map((b) => (
                    <div key={b.title} className="relative rounded-[12px] bg-white p-4 lg:p-5">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <p className="text-[16px] font-medium leading-[1.2] tracking-[-0.02em] text-[#0b0b0b] lg:font-normal lg:leading-6 lg:tracking-normal">{b.title}</p>
                          <p className="mt-1 text-[14px] leading-[18px] text-[#535353] lg:mt-0 lg:leading-5">{b.range}</p>
                        </div>
                        <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-[8px] bg-[#edebfc] px-2 py-1.5 text-[12px] font-semibold leading-3 text-[#00063d] lg:absolute lg:right-5 lg:top-1/2 lg:-translate-y-1/2 lg:text-[13px]">
                          <img decoding="async" src="/assets/program/icon-book-open.svg" alt="" aria-hidden className="h-[12.2px] w-4" />
                          {b.exam}
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2 lg:mt-3">
                        {b.chapters.map((n) => (
                          <span
                            key={n}
                            className="flex size-9 items-center justify-center rounded-[8px] border-[0.58px] border-[#d4d4d4] bg-white text-[12px] font-medium leading-3 text-[#0a0a0a] shadow-[8px_16px_18px_rgba(0,0,0,0.04),2px_4px_10px_rgba(0,0,0,0.05)] lg:size-10 lg:border lg:border-[#ececec] lg:text-[14px] lg:text-[#0b0b0b] lg:shadow-[0_6px_14px_rgba(0,0,0,0.06)]"
                          >
                            {n}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            {/* 3 ── Final semester examination */}
            <Reveal className="overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white shadow-[0px_21px_10.5px_rgba(0,0,0,0.02),0px_5px_6px_rgba(0,0,0,0.02)] lg:rounded-[20px] lg:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.08)]">
              <ExamFlowDesktop />
              <ExamFlowStacked />
            </Reveal>
          </div>
        </Container>
        {/* on phones the feature cards scroll under the column edge — keep the rails on top */}
        <PageGrid chessboard={false} className="z-10" mobileGutter />
      </section>
    </>
  );
}
