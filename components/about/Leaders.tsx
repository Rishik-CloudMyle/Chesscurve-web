import Reveal from "@/lib/Reveal";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "About us" / "Programs Sections" (node 5205:7797) — despite the
   layer name, this is "The leaders behind ChessCurve": two mentor cards
   (Figma "Model inner") on a near-black chessboard panel, alternating
   text/photo sides, reusing the same photo assets as the Hero mentor modal. */

const CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.04'/%3E%3Crect y='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.04'/%3E%3C/svg%3E\")";

const CARD_CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Crect x='36' width='36' height='36' fill='%23f4f4f4'/%3E%3Crect y='36' width='36' height='36' fill='%23f4f4f4'/%3E%3C/svg%3E\")";

const LEADERS = [
  {
    name: "GM Abhijeet Gupta",
    role: "CHIEF CHESS MENTOR & BRAND AMBASSADOR",
    tags: [
      { label: "World Champion", bg: "#ecd7ff", color: "#9c33ff" },
      { label: "Arjuna Awardee", bg: "#ffe4cc", color: "#ff6800" },
      { label: "Five-Time Commonwealth Champion", bg: "#dde7ff", color: "#335cff" },
    ],
    photo: "/assets/hero/modal/abhijeet-photo.png",
    blob: "#89f0c7",
    bullets: [
      { bold: "World Junior Champion (2008)" },
      { bold: "Arjuna Award Recipient", text: "— India's 2nd Highest Sporting Honour" },
      { bold: "5× Commonwealth Chess Champion", text: "— A historic World record" },
      { bold: "Former Indian Champion" },
      { bold: "Olympiad Silver", text: "Medallist" },
      { bold: "Champion of elite international tournaments", text: "across 5 Continents" },
      { text: "Multiple National & International Tournament Winner" },
    ],
    reversed: false,
  },
  {
    name: "Vishal Sareen",
    role: "CHIEF CURRICULUM ARCHITECT",
    tags: [{ label: "FIDE Senior Trainer", bg: "#ffe4cc", color: "#ff6800" }],
    photo: "/assets/hero/modal/vishal-photo.png",
    blob: "#b199e0",
    bullets: [
      { bold: "FIDE Senior Trainer (FST)" },
      {
        bold: "20+ years",
        text: "of Elite Coaching Has guided India's National Cadet, Youth, Sub-Junior, Junior and Women's teams, along with international teams at World and Asian Championships.",
      },
      { bold: "FIDE Trainers' Commission Councillor" },
      { text: "Chief Curriculum Architect — ChessCurve" },
      {
        bold: "Mentor Behind Champions",
        text: "has coached players including GM Abhijeet Gupta, GM Parimarjan Negi, GM Sahaj Grover and WGM/IM Tania Sachdev.",
      },
    ],
    reversed: true,
  },
];

export default function Leaders() {
  return (
    <section id="coaches" className="relative overflow-hidden bg-[#0b0b0b]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{ backgroundImage: CHESS, backgroundSize: "160px 160px" }}
      />

      <div className="relative mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-6 py-16 sm:py-20">
        <Reveal className="mx-auto flex max-w-[680px] flex-col items-center gap-4 pb-14 text-center">
          <SectionEyebrow tone="purple">Programs</SectionEyebrow>
          <h2 className="flex flex-col text-[28px] font-medium leading-[1.15] text-white sm:text-[38px] lg:text-[44px] lg:leading-[1.1]">
            <span>The leaders behind</span>
            <span
              className="bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
              style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
            >
              ChessCurve
            </span>
          </h2>
          <p className="max-w-[540px] text-[15px] leading-7 text-[#a3a3a3] sm:text-[17px]">
            A faculty of titled trainers — FIDE-rated, tournament-tested, and hand-selected for
            their teaching craft.
          </p>
        </Reveal>

        <div className="mx-auto flex max-w-[1120px] flex-col gap-8">
          {LEADERS.map((l) => (
            <Reveal
              key={l.name}
              className={`flex flex-col overflow-hidden rounded-[20px] bg-white lg:flex-row ${
                l.reversed ? "lg:flex-row-reverse" : ""
              }`}
            >
              <div className="flex flex-1 flex-col gap-5 p-6 text-left sm:p-10">
                <p className="text-[12px] font-semibold uppercase tracking-[0.5px] text-[#9c33ff]">{l.role}</p>
                <p
                  className="text-[28px] italic leading-[1.15] text-[#00063d] sm:text-[34px]"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  {l.name}
                </p>
                <div className="flex flex-wrap gap-2">
                  {l.tags.map((t) => (
                    <span
                      key={t.label}
                      className="rounded-[8px] px-3 py-1.5 text-[13px] font-medium"
                      style={{ backgroundColor: t.bg, color: t.color }}
                    >
                      {t.label}
                    </span>
                  ))}
                </div>
                <div className="h-px w-full bg-[#eee]" />
                <div className="flex flex-col gap-3">
                  <p className="text-[12px] tracking-[-0.12px] text-[#4d5177]">WHY HE IS DIFFERENT:</p>
                  <ul className="flex flex-col gap-2.5">
                    {l.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#ec1380]">
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden>
                            <path d="M6 12.5l3.6 3.6L18 8" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </span>
                        <p className="flex-1 text-[15px] leading-6 text-[#00063d]">
                          {b.bold && <span className="font-semibold">{b.bold}</span>}
                          {b.bold && b.text ? " " : ""}
                          {b.text}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                className="relative flex-1 overflow-hidden"
                style={{ backgroundImage: CARD_CHESS, backgroundSize: "72px 72px", backgroundColor: "#fff" }}
              >
                <div
                  className="absolute bottom-[-10%] left-1/2 h-[85%] w-[85%] -translate-x-1/2 rounded-full"
                  style={{ backgroundColor: l.blob }}
                />
                <img
                  src={l.photo}
                  alt={l.name}
                  className="absolute bottom-0 left-1/2 h-[105%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
