import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "Win Section" (node 5317:6355): a full-width #0b0b0b block whose dark
   chessboard (exported "Dark Background" pattern) shows through the header and
   fades to solid black behind the table, carrying the "Why ChessCurve Wins"
   header and a 3-column comparison table — Features vs Traditional Academies
   vs the ChessCurve logo column. */

const ROWS: readonly (readonly [string, false | string])[] = [
  ["Structured Semester-Based Curriculum", false],
  ["Digital Semester Books", false],
  ["AI-Powered Classroom", false],
  ["AI Progress Reports & Analytics", false],
  ["Dedicated Parent View", false],
  ["Monthly Parent-Mentor Meetings", false],
  ["FIDE-Rated Coaches", "Rare"],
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

function TheirsCell({ value }: { value: false | string }) {
  if (value === false) {
    return <img decoding="async" src="/assets/comparison-table/x-mark.svg" alt="No" className="size-6" />;
  }
  return <span className="text-[12px] leading-5 text-white sm:text-[14px]">{value}</span>;
}

export default function ComparisonTable() {
  return (
    <section id="comparison" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <div className="relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] lg:px-6">
        {/* Figma "Row" (in node 5671:105282) pads the dark panel 16px on ALL
           sides — including below, so the panel clears the section's bottom
           rule instead of sitting on it. */}
        <div className="p-4">
          <div className="relative overflow-hidden bg-[#0b0b0b] text-white">
            {/* dark chessboard visible up top, fading to solid black behind the table */}
            <div
              aria-hidden
              className="absolute inset-0 [--tile:80px] sm:[--tile:160px]"
              style={{
                backgroundColor: "#0b0b0b",
                backgroundImage: 'url("/assets/comparison-table/dark-chessboard.png")',
                // 160px squares read as a handful of huge blocks on a phone —
                // halve the tile below sm so the texture stays a texture
                backgroundSize: "var(--tile) var(--tile)",
                backgroundRepeat: "repeat",
                backgroundPosition: "center top",
              }}
            />
            {/* Figma (node 5671:105282 "BG Pattern"): the wash is transparent at
               the very top — pattern fully visible — and fades to solid
               #0b0b0b by 38.374% of the panel (Figma stores it flipped as a
               to-top gradient with its solid stop at 61.626%), staying solid
               behind the table. No dark cap at the top edge. */}
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(10,10,10,0) 0%, #0b0b0b 38.374%, #0b0b0b 100%)",
              }}
            />

            <div className="relative flex flex-col items-center gap-14 px-5 py-16 sm:px-10 sm:py-20 lg:px-16">
              <Reveal className="flex w-full max-w-[520px] flex-col items-center gap-5 px-2 text-center sm:px-8">
                {/* Figma's badge here is pink (#ec1380 / #ce0866), not purple */}
                <SectionEyebrow tone="pink">Why ChessCurve Wins</SectionEyebrow>

                <div className="flex flex-col items-center gap-4">
                  <h2 className="text-[30px] font-medium leading-[1.15] tracking-[-0.03em] text-white sm:text-[40px] lg:text-[48px] lg:leading-[54px]">
                    Industry Firsts that Redefine{" "}
                    <span
                      className="bg-[linear-gradient(149deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
                      style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                    >
                      Chess Education.
                    </span>
                  </h2>
                  <p className="max-w-[460px] text-[16px] leading-6 tracking-[-0.16px] text-white/70 sm:text-[18px] sm:leading-7 sm:tracking-[-0.18px]">
                    A faculty of titled trainers — FIDE-rated, tournament-tested, and hand-selected for
                    their teaching craft.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.1} className="w-full max-w-[821px] overflow-x-auto">
                <table className="w-full border-separate sm:min-w-[560px] border-spacing-x-0.5 border-spacing-y-0 text-left">
                  <thead>
                    <tr>
                      <th className="min-h-12 border-b border-white/[0.05] px-2 py-3 align-middle text-[12px] font-medium leading-5 text-white sm:px-4 sm:text-[14px]">
                        FEATURES
                      </th>
                      <th className="min-h-12 w-[78px] border-b border-white/[0.05] px-1 py-3 text-center align-middle text-[11px] font-medium leading-4 text-white sm:w-[180px] sm:px-4 sm:text-[14px] sm:leading-5">
                        Traditional Academies
                      </th>
                      <th className="min-h-12 w-[92px] border-b border-white/[0.05] bg-white/[0.05] px-1.5 py-3 align-middle sm:w-[180px] sm:px-4">
                        <span className="flex justify-center">
                          <img decoding="async"
                            src="/assets/comparison-table/logo-chesscurve-dark.png"
                            alt="ChessCurve"
                            className="h-auto w-[80px] mix-blend-screen sm:h-8 sm:w-[140px]"
                          />
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {ROWS.map(([label, theirs], i) => (
                      <tr key={label}>
                        {/* min-height rather than a fixed h-12: several labels
                           wrap to two lines on mobile and were overflowing the
                           48px row. align-middle keeps the marks centred
                           against the taller rows. */}
                        <td className="min-h-12 border-b border-white/[0.05] px-2 py-3 align-middle text-[13px] font-normal leading-5 text-white sm:px-4 sm:text-[14px]">
                          {label}
                        </td>
                        <td className="min-h-12 border-b border-white/[0.05] px-1 py-3 align-middle sm:px-4">
                          <div className="flex justify-center">
                            <TheirsCell value={theirs} />
                          </div>
                        </td>
                        <td className="min-h-12 border-b border-white/[0.05] bg-white/[0.05] px-1 py-3 align-middle sm:px-4">
                          <div className="flex justify-center">
                            <img decoding="async" src="/assets/comparison-table/check-mark.svg" alt="Yes" className="size-5" />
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
