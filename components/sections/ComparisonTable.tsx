import Reveal from "@/lib/Reveal";
import Logo from "../Logo";
import { Container, Heading } from "../ui";

const ROWS = [
  ["Structured Semester-Based Curriculum", false],
  ["Physical Semester Books", false],
  ["AI-Powered Classroom", false],
  ["AI Progress Reports & Analytics", false],
  ["Dedicated Parent View", false],
  ["Monthly Parent-Mentor Meetings", false],
  ["100% FIDE-Rated Coaches", "Rare"],
  ["Learn in Regional Languages", "Limited"],
  ["Graduation Ceremony & Certificate", false],
  ["ChessCurve Passport", false],
  ["Holiday Pause Facility", false],
  ["Scholarship Program", false],
  ["Psychology & Mindset Sessions", false],
  ["Dedicated Relationship Manager", false],
  ["14-Day Money-Back Guarantee", false],
  ["Affordable Premium Pricing", "Expensive"],
] as const;

function TheirsCell({ value }: { value: false | string }) {
  if (value === false) {
    return <img src="/assets/comparison-table/x-icon.svg" alt="No" className="h-6 w-6 opacity-40" />;
  }
  return <span className="text-sm text-white">{value}</span>;
}

export default function ComparisonTable() {
  return (
    <section className="relative overflow-hidden bg-navy py-6 text-white">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[873px] w-full max-w-[1280px] -translate-x-1/2 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "url(/assets/student-pride/pattern-dark.png)",
            backgroundSize: "160px 160px",
            backgroundPosition: "top left",
          }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to bottom, transparent 0%, #0b0b0b 45%, #0b0b0b 100%)" }}
        />
      </div>

      <Container className="relative flex flex-col items-center px-16 py-20 text-center">
        <Reveal className="flex max-w-[768px] flex-col items-center gap-5 px-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-4">
            <img src="/assets/comparison-table/eyebrow-graduation-cap.png" alt="" className="h-6 w-6" />
            <span className="text-[15px] text-white">Why Chesscurve Wins</span>
          </span>
          <Heading tone="dark">
            Industry firsts that <em>redefine chess education.</em>
          </Heading>
          <p className="max-w-[460px] text-lg leading-7 tracking-[-0.18px] text-white/60">
            A faculty of titled trainers — FIDE-rated, tournament-tested, and hand-selected for their
            teaching craft.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 w-full max-w-[821px] overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr>
                <th className="w-[420px] border-b border-white/5 px-4 py-3 text-sm font-medium text-white">
                  Features
                </th>
                <th className="w-[180px] border-b border-white/5 px-4 py-3 text-center text-sm font-medium text-white">
                  Traditional Academies
                </th>
                <th className="w-[180px] border-b border-white/5 px-4 py-3">
                  <Logo className="mx-auto h-8" />
                </th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, theirs]) => (
                <tr key={label}>
                  <td className="h-12 border-b border-white/5 px-4 text-sm text-white">{label}</td>
                  <td className="h-12 border-b border-white/5 px-4">
                    <div className="flex justify-center">
                      <TheirsCell value={theirs} />
                    </div>
                  </td>
                  <td className="h-12 border-b border-white/5 bg-white/5 px-4">
                    <div className="flex justify-center">
                      <img src="/assets/comparison-table/check-icon.svg" alt="Yes" className="h-6 w-6" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>
      </Container>
    </section>
  );
}
