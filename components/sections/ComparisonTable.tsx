import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";

/* Figma "Struggle Section" / comparison (node 852:2227), 1512 × 1260.
   #fcfcfc page, an inset #0a0a0a panel (1248, 16px inset) carrying a faint
   dark chessboard that fades to solid black behind the table. */

const DARK_CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='156' height='156'%3E%3Crect x='78' width='78' height='78' fill='%23181818'/%3E%3Crect y='78' width='78' height='78' fill='%23181818'/%3E%3C/svg%3E\")";

const ROWS: readonly (readonly [string, false | string])[] = [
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
];

/** ChessCurve wordmark, white "chess" + orange "curve" (Figma "Logo" 853:2703). */
function ChessCurveWordmark() {
  return (
    <span className="inline-flex items-center gap-[5px] text-[19px] font-bold leading-none tracking-[-0.02em]">
      <svg width="15" height="16" viewBox="0 0 11 12" fill="none" aria-hidden>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M6.84051 6.425C5.58609 6.425 4.33167 6.425 3.07724 6.425C2.67884 6.42769 2.64116 6.46807 2.7919 6.84762C3.26837 8.0509 4.16208 8.72657 5.44611 8.84501C6.55248 8.9473 7.53771 8.65927 8.34797 7.85708C8.69523 7.51252 8.70331 7.52598 9.05863 7.85439C9.48575 8.2492 9.91735 8.63773 10.3534 9.01998C10.5311 9.17342 10.5499 9.2811 10.375 9.46684C9.3009 10.6109 7.96572 11.1358 6.42057 11.2785C3.94672 11.5019 1.70707 10.4225 0.678769 8.34432C-0.31454 6.33886 -0.231093 4.31724 1.01795 2.45176C2.28044 0.562051 4.14862 -0.188987 6.38289 0.0398241C8.74099 0.282095 10.5311 2.0749 10.8837 4.45184C10.9591 4.96868 11.0103 5.48552 11.0049 6.01314C10.9995 6.31194 10.908 6.41692 10.6011 6.41423C9.34666 6.40077 8.09224 6.40884 6.84051 6.40884C6.84051 6.41423 6.84051 6.41961 6.84051 6.425ZM5.55648 4.40608C5.55648 4.40428 5.55648 4.40338 5.55648 4.40338C6.33354 4.40518 7.1106 4.40518 7.88766 4.40338C8.36951 4.40069 8.39912 4.35493 8.20261 3.91346C7.74229 2.87439 6.70861 2.24987 5.5161 2.29025C4.36397 2.33063 3.20915 3.12742 2.84574 4.11804C2.76498 4.34147 2.82421 4.40877 3.05033 4.40877C3.88481 4.40518 4.7202 4.40428 5.55648 4.40608Z"
          fill="#fff"
        />
      </svg>
      <span>
        <span className="text-white">chess</span>
        <span className="text-[#ff6800]">curve</span>
      </span>
    </span>
  );
}

function TheirsCell({ value }: { value: false | string }) {
  if (value === false) {
    return <img src="/assets/comparison-table/x-icon.svg" alt="No" className="size-6 opacity-40" />;
  }
  return <span className="text-[14px] tracking-[-0.14px] text-white/70">{value}</span>;
}

export default function ComparisonTable() {
  return (
    <section id="comparison" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] px-6">
        <div className="p-4">
          <div className="relative overflow-hidden bg-[#0a0a0a] text-white">
            {/* full dark chessboard */}
            <div
              aria-hidden
              className="absolute inset-0"
              style={{ backgroundColor: "#0a0a0a", backgroundImage: DARK_CHESS, backgroundSize: "156px 156px" }}
            />
            {/* solid at the top, chessboard fading in lower down */}
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(10,10,10,0) 0%, #0a0a0a 46%, #0a0a0a 100%)",
              }}
            />

            <div className="relative flex flex-col items-center gap-10 px-16 py-16">
              <Reveal className="flex w-full max-w-[540px] flex-col items-center gap-5 px-10 text-center">
                <span className="inline-flex items-center gap-2.5 rounded-[120px] border border-[#e5e5e5]/10 bg-white/10 py-1.5 pl-1.5 pr-4 drop-shadow-[0px_48px_6.5px_rgba(0,0,0,0),0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
                  <img src="/assets/comparison-table/eyebrow-graduation-cap.png" alt="" className="size-6 object-contain" />
                  <span className="text-[15px] leading-5 text-white">Why Chesscurve Wins</span>
                </span>

                <div className="flex flex-col items-center gap-4">
                  <h2 className="flex flex-col whitespace-nowrap text-[48px] leading-[1.1]">
                    <span className="font-medium tracking-[-1.44px] text-white">Industry firsts that</span>
                    <span
                      className="bg-[linear-gradient(108deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic tracking-[-0.96px] text-transparent"
                      style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                    >
                      redefine chess education.
                    </span>
                  </h2>
                  <p className="text-[18px] leading-7 tracking-[-0.18px] text-white/70">
                    A faculty of titled trainers — FIDE-rated, tournament-tested, and hand-selected for
                    their teaching craft.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="w-full max-w-[821px] overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead>
                    <tr>
                      <th className="border-b border-white/10 px-4 py-3.5 text-[14px] font-semibold tracking-[-0.14px] text-white">
                        FEATURES
                      </th>
                      <th className="w-[180px] border-b border-white/10 px-4 py-3.5 text-center text-[14px] font-normal tracking-[-0.14px] text-white">
                        Traditional Academies
                      </th>
                      <th className="w-[180px] border-b border-white/10 bg-white/[0.06] px-4 py-2">
                        <span className="flex justify-center">
                          <ChessCurveWordmark />
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map(([label, theirs]) => (
                      <tr key={label}>
                        <td className="h-12 border-b border-white/10 px-4 text-[14px] tracking-[-0.14px] text-white">
                          {label}
                        </td>
                        <td className="h-12 border-b border-white/10 px-4">
                          <div className="flex justify-center">
                            <TheirsCell value={theirs} />
                          </div>
                        </td>
                        <td className="h-12 border-b border-white/10 bg-white/[0.06] px-4">
                          <div className="flex justify-center">
                            <img src="/assets/comparison-table/check-icon.svg" alt="Yes" className="size-6" />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
