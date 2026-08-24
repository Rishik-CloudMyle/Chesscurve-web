import Reveal from "@/lib/Reveal";
import AIChatMock from "../AIChatMock";
import CoachesCard from "../ecosystem/CoachesCard";
import GraduationCard from "../ecosystem/GraduationCard";
import PlatformCard from "../ecosystem/PlatformCard";
import LanguageCard from "../ecosystem/LanguageCard";
import BeyondChessCard from "../ecosystem/BeyondChessCard";
import ParentCard from "../ecosystem/ParentCard";
import { Container, Heading } from "../ui";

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
    body: "Personalized mentorship from experienced, FIDE-rated coaches.",
    render: () => <CoachesCard />,
  },
  {
    title: "Learn in Your Language",
    body: "English, Hindi, Tamil, Telugu, Marathi and more.",
    render: () => <LanguageCard />,
  },
];

// Row 3: one narrow card + one wide card (2/3 width).
const ROW3: Feature[] = [
  {
    title: "Beyond Chess",
    body: "Psychology, mindset training, focused holistic development.",
    render: () => <BeyondChessCard />,
  },
  {
    title: "Parent Partnership",
    body: "Monthly parent-mentor meetings, progress reports, dedicated PM.",
    render: () => <ParentCard />,
  },
];

function Card({ f, className = "" }: { f: Feature; className?: string }) {
  return (
    <div
      className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-line bg-white text-left shadow-sm transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-orange/40 hover:shadow-[0_20px_40px_-16px_rgba(249,115,22,0.28)] ${className}`}
    >
      {f.render()}
      <div className="flex flex-col gap-1.5 p-6">
        <h3 className="font-display text-base font-bold text-ink transition-colors group-hover:text-orange">
          {f.title}
        </h3>
        <p className="text-sm leading-relaxed text-ink-soft">{f.body}</p>
      </div>
    </div>
  );
}

export default function Ecosystem() {
  return (
    <section id="ecosystem" className="bg-paper-muted py-20">
      <Container className="flex flex-col items-center text-center">
        <Reveal className="flex flex-col items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
            <img src="/assets/ecosystem/eyebrow-graduation-cap.png" alt="" className="h-6 w-6" />
            <span className="text-[15px] text-navy">Twelve promises. Zero compromises.</span>
          </span>
          <Heading>
            More than classes. <em>A complete chess ecosystem.</em>
          </Heading>
          <p className="max-w-xl text-ink-soft">
            Everything your child needs to learn, grow, compete, and succeed — all in one place.
          </p>
        </Reveal>

        <Reveal stagger className="mt-12 flex w-full flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {ROW1.map((f) => (
              <Card key={f.title} f={f} />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ROW2.map((f) => (
              <Card key={f.title} f={f} />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            <Card f={ROW3[0]} />
            <Card f={ROW3[1]} className="lg:col-span-2" />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
