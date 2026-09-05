import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "Program Page" / prog2 (node 5273:2361) — every semester ends with a
   verifiable certificate; a framed certificate mock beside the proof points. */

const POINTS = [
  {
    title: "Semester certificates",
    body: "A dated certificate at the end of every semester, signed by the lead coach and stamped with the student's rating band.",
  },
  {
    title: "Verifiable record",
    body: "Each certificate carries a unique ID that resolves on chesscurve.com — shareable with schools and tournaments.",
  },
  {
    title: "Graduation Gold Seal",
    body: "Completing all semesters unlocks the Gold Seal diploma and a final AI mastery & performance report.",
  },
];

export default function Certification() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard bottomRule />

      <div className="relative mx-auto grid w-full max-w-[1328px] lg:w-[87.8%] items-center gap-12 px-6 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
        <Reveal className="flex flex-col gap-5">
          <SectionEyebrow tone="purple" className="self-start">
            Certification
          </SectionEyebrow>
          <h2 className="text-[28px] font-medium leading-[1.15] tracking-[-1px] text-[#0b0b0b] sm:text-[38px] lg:text-[44px] lg:leading-[1.1]">
            Every milestone.{" "}
            <span
              className="bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
              style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
            >
              Officially Recognised.
            </span>
          </h2>
          <p className="max-w-[520px] text-[16px] leading-7 tracking-[-0.18px] text-[#535353] sm:text-[18px]">
            Progress at ChessCurve isn&apos;t just a feeling — it&apos;s documented. Students collect
            recognised certificates they can show to schools, parents and tournament organisers.
          </p>
          <ul className="mt-2 flex flex-col gap-5">
            {POINTS.map((p) => (
              <li key={p.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#9c33ff] text-white">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <path d="M6 12.5l3.6 3.6L18 8" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  <span className="block text-[16px] font-semibold text-[#0b0b0b]">{p.title}</span>
                  <span className="mt-1 block text-[14px] leading-6 text-[#535353]">{p.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="flex justify-center">
          <div className="w-full max-w-[460px] rotate-[-2deg] rounded-[16px] border border-[#e6e6e6] bg-white p-4 shadow-[0_40px_80px_-32px_rgba(0,0,0,0.28)]">
            <div className="rounded-[10px] border-2 border-[#ff6800]/40 p-6 text-center">
              <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-[#fff1e6]">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="#ff6800" aria-hidden>
                  <path d="M12 2l2.9 6 6.6.6-5 4.4 1.5 6.5L12 17.8 6 19.9l1.5-6.5-5-4.4L9.1 8z" />
                </svg>
              </div>
              <p
                className="mt-4 text-[22px] italic text-[#00063d]"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                Certificate of Completion
              </p>
              <p className="mt-1 text-[11px] uppercase tracking-[0.4px] text-[#80839e]">
                ChessCurve Academy
              </p>
              <div className="my-5 h-px w-full bg-[#eee]" />
              <p className="text-[12px] text-[#535353]">This certifies that</p>
              <p
                className="mt-1 text-[18px] italic text-[#0b0b0b]"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                Student Name
              </p>
              <p className="mt-1 text-[12px] leading-5 text-[#535353]">
                has successfully completed <span className="font-semibold">Semester 3 — Intermediate</span>
                <br />
                Rating band 1200–1400
              </p>
              <div className="mt-6 flex items-end justify-between text-left">
                <span>
                  <span className="block h-8 w-24 border-b border-[#c9c9c9]" />
                  <span className="text-[10px] text-[#80839e]">Lead Coach</span>
                </span>
                <span className="text-right">
                  <span className="block text-[10px] text-[#80839e]">Verify ID</span>
                  <span className="text-[11px] font-semibold text-[#0b0b0b]">CC-3F19-8A2</span>
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
