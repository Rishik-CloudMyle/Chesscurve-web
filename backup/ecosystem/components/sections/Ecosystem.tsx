import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import AIChatMock from "../AIChatMock";
import CoachesCard from "../ecosystem/CoachesCard";
import GraduationCard from "../ecosystem/GraduationCard";
import PlatformCard from "../ecosystem/PlatformCard";
import LanguageCard from "../ecosystem/LanguageCard";
import BeyondChessCard from "../ecosystem/BeyondChessCard";
import ParentCard from "../ecosystem/ParentCard";
import { Container } from "../ui";

type Feature = {
  title: string;
  body: string;
  render: () => React.ReactNode;
};

// Row 1: two equal-width cards.
const ROW1: Feature[] = [
  {
    title: "AI-Powered Learning",
    body: "Live doubt solving, AI progress reports, and Cheeku AI guiding every step.",
    render: () => <AIChatMock />,
  },
  {
    title: "One Advanced Platform",
    body: "Students, parents & coaches connected on one system.",
    render: () => <PlatformCard />,
  },
];

// Row 2: three equal-width cards.
const ROW2: Feature[] = [
  {
    title: "Structured Graduation",
    body: "A semester-based curriculum from beginner to advanced.",
    render: () => <GraduationCard />,
  },
  {
    title: "FIDE Coaches",
    body: "Personalized mentorship from experienced FIDE-rated coaches.",
    render: () => <CoachesCard />,
  },
  {
    title: "Learn in Your Language",
    body: "English, Telugu, Hindi, Tamil, Kannada, Malayalam.",
    render: () => <LanguageCard />,
  },
];

// Row 3: one narrow card + one wide card (2/3 width).
const ROW3: Feature[] = [
  {
    title: "Beyond Chess",
    body: "Psychology, masterclasses, holistic development.",
    render: () => <BeyondChessCard />,
  },
  {
    title: "Parent Partnership",
    body: "Monthly Parent–Mentor meetings, progress reports, dedicated RM.",
    render: () => <ParentCard />,
  },
];

function Card({ f, className = "" }: { f: Feature; className?: string }) {
  return (
    <div
      className={`group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-white text-left shadow-[0_1px_3px_rgba(0,0,0,0.04),0_12px_28px_-14px_rgba(0,0,0,0.12)] transition-[transform,box-shadow,border-color] duration-300 ease-out hover:-translate-y-1.5 hover:border-orange/50 hover:shadow-[0_28px_50px_-20px_rgba(255,104,0,0.35)] ${className}`}
    >
      {f.render()}
      <div className="flex flex-col gap-2 p-6">
        <h3 className="text-[20px] font-medium leading-7 tracking-[-0.2px] text-navy transition-colors group-hover:text-orange">
          {f.title}
        </h3>
        <p className="max-w-[340px] text-[16px] leading-6 text-ink-soft">
          {f.body}
        </p>
      </div>
    </div>
  );
}

const FILES = ["A", "B", "C", "D", "E", "F", "G", "H"];
const FILES16 = [...FILES, ...FILES];
const FILES16_REV = [...FILES16].reverse();
// enough rank numbers (1–8 repeating) to run the full height of the board
const RANKS_L = Array.from({ length: 20 }, (_, i) => (i % 8) + 1);
const RANKS_R = Array.from({ length: 20 }, (_, i) => 8 - (i % 8));

/* Figma "BG Pattern" (842:3338): the 80px chessboard + column rails + A–H / 1–8
   coordinate labels, starting behind the bento grid (~y370). The labels sit
   just outside the 1280 column, so that layer must NOT be clipped. */
function GridBackdrop() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-[76px] top-[330px]" aria-hidden>
      <PageGrid chessboard bottomRule />

      <div className="absolute inset-y-0 left-1/2 w-[1280px] -translate-x-1/2 text-[15px] font-medium leading-5 tracking-[-0.15px] text-[#dddddd]">
        {/* file letters — top + bottom */}
        <div className="absolute inset-x-0 top-[2px]">
          {FILES16.map((f, i) => (
            <span key={i} className="absolute -translate-x-1/2 text-center" style={{ left: 40 + i * 80, width: 16 }}>
              {f}
            </span>
          ))}
        </div>
        <div className="absolute inset-x-0 bottom-[2px]">
          {FILES16_REV.map((f, i) => (
            <span key={i} className="absolute -translate-x-1/2 text-center" style={{ left: 40 + i * 80, width: 16 }}>
              {f}
            </span>
          ))}
        </div>
        {/* rank numbers — both edges */}
        <div className="absolute left-[-10px] top-0">
          {RANKS_L.map((n, i) => (
            <span key={i} className="absolute -translate-x-1/2 text-center" style={{ top: 30 + i * 80, width: 16 }}>
              {n}
            </span>
          ))}
        </div>
        <div className="absolute left-[1290px] top-0">
          {RANKS_R.map((n, i) => (
            <span key={i} className="absolute -translate-x-1/2 text-center" style={{ top: 30 + i * 80, width: 16 }}>
              {n}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="relative overflow-hidden bg-[#fcfcfc] py-12 sm:py-16 lg:py-20">
      <GridBackdrop />
      <Container className="relative flex flex-col items-center text-center">
        <Reveal className="flex max-w-[540px] flex-col items-center gap-5 px-2 sm:px-10">
          <SectionEyebrow tone="purple">Twelve promises. Zero compromises.</SectionEyebrow>
          <div className="flex flex-col items-center gap-4">
            <h2 className="flex flex-col text-[30px] leading-[1.15] sm:text-[40px] lg:text-[48px] lg:leading-[1.1]">
              <span className="font-medium tracking-[-1.44px] text-[#00063d]">More than classes.</span>
              <span
                className="bg-[linear-gradient(110deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic tracking-[-0.96px] text-transparent"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                A complete chess ecosystem.
              </span>
            </h2>
            <p className="text-[18px] leading-7 tracking-[-0.18px] text-[#4d5177]">
              Everything your child needs to learn, grow, compete, and succeed—all in one place.
            </p>
          </div>
        </Reveal>

        <Reveal stagger className="mt-12 flex w-full flex-col gap-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {ROW1.map((f) => (
              <Card key={f.title} f={f} />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ROW2.map((f) => (
              <Card key={f.title} f={f} />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <Card f={ROW3[0]} />
            <Card f={ROW3[1]} className="lg:col-span-2" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
