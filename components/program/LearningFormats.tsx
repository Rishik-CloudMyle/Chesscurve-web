import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "Program Page" / prog1 (node 5273:2064) — one curriculum, three
   delivery formats. */

const FORMATS = [
  {
    tag: "1-on-1",
    accent: "#9c33ff",
    title: "Private Coaching",
    body: "A dedicated coach builds the entire semester around one student — pace, opening repertoire and homework are fully personalised.",
    points: ["Fully personalised study plan", "Flexible scheduling", "Fastest rating progression"],
    best: "Best for competitive players and fast movers",
  },
  {
    tag: "Buddy",
    accent: "#ff6800",
    title: "Pair Learning",
    body: "Two students of a similar level learn together — sparring after every concept keeps motivation and accountability high.",
    points: ["Built-in practice partner", "Shared, lower cost", "Friendly rivalry"],
    best: "Best for friends or siblings learning together",
    featured: true,
  },
  {
    tag: "Group",
    accent: "#16a34a",
    title: "Small Batch",
    body: "A capped batch of 4–6 students follows the same semester map with live group analysis, tournaments and a class leaderboard.",
    points: ["Team tournaments & leaderboard", "Most affordable", "Community of peers"],
    best: "Best for beginners and social learners",
  },
];

export default function LearningFormats() {
  return (
    <section id="programs" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-6">
        <Reveal className="flex flex-col items-center gap-12 py-16 text-center sm:py-20">
          <div className="flex max-w-[640px] flex-col items-center gap-4">
            <SectionEyebrow tone="purple">Learning Formats</SectionEyebrow>
            <h2 className="text-[28px] font-medium leading-[1.15] tracking-[-1px] text-[#0b0b0b] sm:text-[38px] lg:text-[44px] lg:leading-[1.1]">
              The same curriculum, taught the way your{" "}
              <span
                className="bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                child learns best.
              </span>
            </h2>
            <p className="text-[16px] leading-7 tracking-[-0.18px] text-[#535353] sm:text-[18px]">
              Every format runs the same semester-based syllabus, assessments and milestones — you
              choose the level of attention and the price that fits.
            </p>
          </div>

          <div className="grid w-full gap-6 text-left lg:grid-cols-3">
            {FORMATS.map((f) => (
              <div
                key={f.tag}
                className={`relative flex flex-col rounded-[20px] border bg-white p-6 ${
                  f.featured
                    ? "border-[#ff6800] shadow-[0_28px_56px_-20px_rgba(255,104,0,0.4)] lg:-translate-y-3"
                    : "border-[#e6e6e6] shadow-[0_20px_40px_-24px_rgba(0,0,0,0.12)]"
                }`}
              >
                <span
                  className="w-fit rounded-[999px] px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.4px] text-white"
                  style={{ backgroundColor: f.accent }}
                >
                  {f.tag}
                </span>
                <p className="mt-4 text-[20px] font-semibold tracking-[-0.4px] text-[#0b0b0b]">{f.title}</p>
                <p className="mt-2 text-[14px] leading-6 text-[#535353]">{f.body}</p>
                <ul className="mt-4 flex flex-1 flex-col gap-2.5 border-t border-[#eee] pt-4">
                  {f.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-[14px] text-[#404040]">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0" aria-hidden>
                        <circle cx="12" cy="12" r="10" fill={f.accent} />
                        <path d="M7 12.5l3.2 3.2L17 9" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                      {p}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[13px] font-medium" style={{ color: f.accent }}>
                  {f.best}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
