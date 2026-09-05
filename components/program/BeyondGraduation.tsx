import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "Program Page" / feature (node 5273:1815) — the Post-Graduation
   high-performance pathway: two step cards, then "What Students Build" and
   "Graduation Outcome". */

const STEPS = [
  { step: "STEP 4", stepBg: "#9c33ff", name: "Advanced", sem: "Semester 1–2", range: "2100–2400", panel: "#ecd7ff", star: "#9c33ff" },
  { step: "STEP 5", stepBg: "#ff6800", name: "Mastery", sem: "Semester 3–4", range: "1600–2100", panel: "#ffe4cc", star: "#ff6800" },
];

const BUILD = [
  "Advanced opening preparation",
  "High-level tactical & strategic play",
  "Deep middlegame and endgame understanding",
  "Elite tournament preparation",
  "Performance psychology",
];

const OUTCOME = [
  "Gold Seal Certification",
  "Tournament-Ready Preparation",
  "Final AI Mastery & Performance Report",
  "Pathway toward FIDE title aspirations",
];

function Check({ color = "#16a34a", tick = "#fff" }: { color?: string; tick?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="shrink-0" aria-hidden>
      <circle cx="12" cy="12" r="10" fill={color} />
      <path d="M7 12.5l3.2 3.2L17 9" stroke={tick} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function BeyondGraduation() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-6">
        <Reveal className="flex flex-col items-center gap-12 py-16 text-center sm:py-20">
          <div className="flex max-w-[620px] flex-col items-center gap-4">
            <SectionEyebrow tone="pink">Post-Graduation Program</SectionEyebrow>
            <h2 className="flex flex-col text-[28px] font-medium leading-[1.15] tracking-[-1px] text-[#0b0b0b] sm:text-[38px] lg:text-[44px] lg:leading-[1.1]">
              <span>Train beyond graduation.</span>
              <span>
                compete at{" "}
                <span
                  className="bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  the Highest Level.
                </span>
              </span>
            </h2>
            <p className="text-[16px] leading-7 tracking-[-0.18px] text-[#535353] sm:text-[18px]">
              A 4-semester high-performance pathway for serious players preparing for national and
              international competition and aspiring toward CM, FM, IM, and GM titles.
            </p>
          </div>

          <div className="w-full max-w-[900px]">
            <div className="grid gap-6 md:grid-cols-2">
              {STEPS.map((s) => (
                <div key={s.name} className="relative rounded-[20px] border border-[#e6e6e6] bg-white p-5 text-left shadow-[0_20px_40px_-20px_rgba(0,0,0,0.12)]">
                  <span
                    className="absolute -top-3 left-5 rounded-[8px] px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.4px] text-white"
                    style={{ backgroundColor: s.stepBg }}
                  >
                    {s.step}
                  </span>
                  <p className="mt-2 text-[20px] font-semibold tracking-[-0.4px] text-[#0b0b0b]">{s.name}</p>
                  <p className="text-[13px] text-[#80839e]">{s.sem}</p>
                  <div
                    className="mt-4 flex items-center justify-between rounded-[14px] px-4 py-3"
                    style={{ backgroundColor: s.panel }}
                  >
                    <span>
                      <span className="block text-[11px] uppercase tracking-[0.4px] text-[#535353]">Rating Range</span>
                      <span className="text-[15px] font-semibold text-[#0b0b0b]">{s.range}</span>
                    </span>
                    <svg width="26" height="26" viewBox="0 0 24 24" fill={s.star} aria-hidden>
                      <path d="M12 2l2.9 6 6.6.6-5 4.4 1.5 6.5L12 17.8 6 19.9l1.5-6.5-5-4.4L9.1 8z" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            <div className="mx-auto my-6 hidden h-8 w-2/3 border-x-2 border-b-2 border-dashed border-[#d3d3d3] md:block" />

            <div className="mt-6 grid gap-6 md:mt-0 md:grid-cols-2">
              <div className="rounded-[20px] border border-[#e6e6e6] bg-white p-6 text-left">
                <span className="flex size-11 items-center justify-center rounded-[12px] bg-[#16a34a] text-white">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M12 2l2 5 5 .5-3.8 3.4 1.2 5L12 13.9 7.6 15.9l1.2-5L5 7.5 10 7z" />
                  </svg>
                </span>
                <p className="mt-4 text-[18px] font-semibold text-[#0b0b0b]">What Students Build</p>
                <ul className="mt-4 flex flex-col gap-3 border-t border-[#eee] pt-4">
                  {BUILD.map((b) => (
                    <li key={b} className="flex items-center gap-2 text-[14px] text-[#404040]">
                      <Check color="#16a34a" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-[20px] border border-white/20 p-6 text-left text-white shadow-[0_24px_48px_-16px_rgba(255,104,0,0.35)]" style={{ backgroundColor: "#ff6800" }}>
                <span className="flex size-11 items-center justify-center rounded-[12px] bg-white/20 text-white">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M6 3h12v2l-3 4 3 4v6H6v-6l3-4-3-4z" />
                  </svg>
                </span>
                <p className="mt-4 text-[18px] font-semibold">Graduation Outcome</p>
                <ul className="mt-4 flex flex-col gap-3 border-t border-white/25 pt-4">
                  {OUTCOME.map((o) => (
                    <li key={o} className="flex items-center gap-2 text-[14px] text-white/90">
                      <Check color="#ffffff" tick="#ff6800" />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
