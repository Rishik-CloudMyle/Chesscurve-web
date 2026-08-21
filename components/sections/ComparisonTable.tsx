import Reveal from "@/lib/Reveal";
import { Container, Heading } from "../ui";

const ROWS = [
  ["Structured Semester-Based Curriculum", true, false],
  ["Physical Semester Books", true, false],
  ["AI Progress Reports & Analytics", true, false],
  ["Dedicated Parent View", true, false],
  ["Monthly Parent-Mentor Meetings", true, false],
  ["100% FIDE-Rated Coaches", true, "Rare"],
  ["Learn in Regional Languages", true, "Limited"],
  ["Graduation Ceremony & Certificate", true, false],
  ["ChessCurve Passport", true, false],
  ["Scholarship Program", true, false],
  ["Psychology & Mindset Sessions", true, false],
  ["Dedicated Relationship Manager", true, false],
  ["14-Day Money-Back Guarantee", true, false],
  ["Affordable Semester Pricing", true, "Expensive"],
] as const;

function Cell({ value }: { value: true | false | string }) {
  if (value === true) {
    return <img src="/assets/comparison-table/check-icon.svg" alt="Yes" className="h-6 w-6" />;
  }
  if (value === false) {
    return <img src="/assets/comparison-table/x-icon.svg" alt="No" className="h-6 w-6 opacity-40" />;
  }
  return <span className="text-xs font-medium text-white/45">{value}</span>;
}

export default function ComparisonTable() {
  return (
    <section className="bg-navy py-24 text-white">
      <Container className="flex flex-col items-center text-center">
        <Reveal className="flex flex-col items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 py-1.5 pl-1.5 pr-4">
            <img src="/assets/comparison-table/eyebrow-graduation-cap.png" alt="" className="h-6 w-6" />
            <span className="text-[15px] text-white">Why ChessCurve wins</span>
          </span>
          <Heading tone="dark">
            Industry firsts that <em>redefine chess education.</em>
          </Heading>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 w-full overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wide text-white/50">
                <th className="px-6 py-4 font-medium">Features</th>
                <th className="px-6 py-4 text-center font-bold text-orange-bright">ChessCurve</th>
                <th className="px-6 py-4 text-center font-medium">Traditional Academies</th>
              </tr>
            </thead>
            <tbody>
              {ROWS.map(([label, ours, theirs], i) => (
                <tr key={label} className={i % 2 === 0 ? "bg-white/[0.02]" : ""}>
                  <td className="px-6 py-3.5 text-sm text-white/85">{label}</td>
                  <td className="px-6 py-3.5 text-center">
                    <div className="flex justify-center">
                      <Cell value={ours} />
                    </div>
                  </td>
                  <td className="px-6 py-3.5 text-center">
                    <div className="flex justify-center">
                      <Cell value={theirs} />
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
