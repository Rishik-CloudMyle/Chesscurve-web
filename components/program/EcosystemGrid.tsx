import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "Program Page" / testimonials block (node 5273:2588) — the "one
   ecosystem" feature grid. */

const CELLS = [
  {
    accent: "#9c33ff",
    title: "Semester curriculum",
    body: "A structured K-12-style syllabus split into semesters, units and lessons — no guesswork about what to learn next.",
    icon: (
      <path d="M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5zM8 7h8M8 11h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    accent: "#ff6800",
    title: "AI insights & reports",
    body: "Every game and puzzle is analysed. Parents get plain-language reports on strengths, blunders and what to practise.",
    icon: (
      <path d="M4 19V5m4 14v-7m4 7V9m4 10V7m4 12v-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    ),
  },
  {
    accent: "#16a34a",
    title: "Live expert coaching",
    body: "FIDE-rated coaches run the live sessions, review homework and adjust the plan for each student.",
    icon: (
      <path d="M12 12a4 4 0 100-8 4 4 0 000 8zM5 20a7 7 0 0114 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    accent: "#335cff",
    title: "Assessments & milestones",
    body: "End-of-unit tests, rating checkpoints and certificates make progress visible and officially recognised.",
    icon: (
      <path d="M9 12l2 2 4-4m-2-7l7 4v6c0 5-3.5 7.5-7 9-3.5-1.5-7-4-7-9V7z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    accent: "#ec1380",
    title: "Practice & game zone",
    body: "Guided puzzles, sparring and rated games in a safe, kid-friendly arena — no random opponents from the internet.",
    icon: (
      <path d="M6 3h12v3l-4 5 4 5v3H6v-3l4-5-4-5z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    accent: "#0ea5e9",
    title: "Parent dashboard",
    body: "One place to see attendance, homework, upcoming sessions, reports and certificates for every child.",
    icon: (
      <path d="M4 5h16v14H4zM4 9h16M9 19V9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
];

export default function EcosystemGrid() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-6">
        <Reveal className="flex flex-col items-center gap-12 py-16 text-center sm:py-20">
          <div className="flex max-w-[640px] flex-col items-center gap-4">
            <SectionEyebrow tone="purple">The Ecosystem</SectionEyebrow>
            <h2 className="text-[28px] font-medium leading-[1.15] tracking-[-1px] text-[#0b0b0b] sm:text-[38px] lg:text-[44px] lg:leading-[1.1]">
              Everything a student needs,{" "}
              <span
                className="bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                In One Ecosystem.
              </span>
            </h2>
            <p className="text-[16px] leading-7 tracking-[-0.18px] text-[#535353] sm:text-[18px]">
              Curriculum, coaching, practice, analytics and reporting aren&apos;t bolted together from
              different tools — they&apos;re one connected platform.
            </p>
          </div>

          <div className="grid w-full gap-6 text-left sm:grid-cols-2 lg:grid-cols-3">
            {CELLS.map((c) => (
              <div
                key={c.title}
                className="flex flex-col rounded-[20px] border border-[#e6e6e6] bg-white p-6 shadow-[0_20px_40px_-26px_rgba(0,0,0,0.12)] transition-transform hover:-translate-y-1"
              >
                <span
                  className="flex size-11 items-center justify-center rounded-[12px]"
                  style={{ backgroundColor: `${c.accent}1a`, color: c.accent }}
                >
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden>
                    {c.icon}
                  </svg>
                </span>
                <p className="mt-4 text-[17px] font-semibold tracking-[-0.3px] text-[#0b0b0b]">{c.title}</p>
                <p className="mt-2 text-[14px] leading-6 text-[#535353]">{c.body}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
