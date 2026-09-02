import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "Struggle Section" / scholarship (node 891:4180), 1512 × 540.
   A peach (#ffe0cc) inset panel: text content box on the left, the
   graduate illustration filling the right. */

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";
const SHEEN_WHITE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#fff,#fff)";

export default function Scholarship() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] px-6">
        <div className="p-4">
          <Reveal className="flex flex-col items-center gap-14 overflow-hidden bg-[#ffe0cc] md:flex-row">
            <div className="flex max-w-[768px] flex-col items-center gap-5 p-6 text-center sm:p-10 md:items-start md:p-16 md:text-left">
              <SectionEyebrow tone="purple">Scholarship</SectionEyebrow>

              <div className="flex flex-col items-center gap-4 md:w-[417px] md:items-start">
                <h2 className="flex flex-col text-[30px] leading-[1.15] sm:text-[36px] md:items-start lg:text-[40px] lg:leading-[1.1]">
                  <span className="font-medium tracking-[-1.2px] text-[#00063d]">Need financial </span>
                  <span
                    className="bg-[linear-gradient(98.54deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic tracking-[-0.8px] text-transparent"
                    style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                  >
                    Assistance?
                  </span>
                </h2>
                <p className="text-[16px] leading-6 tracking-[-0.16px] text-[#4d5177]">
                  We reserve seats every semester for exceptional students on our Scholarship
                  Program. Ask our team — no child should miss chess.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-3 md:justify-start">
                <a
                  href="#final-cta"
                  className="rounded-[10px] border border-white/[0.12] px-4 py-3 text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99]"
                  style={{ backgroundImage: SHEEN_ORANGE }}
                >
                  Apply for scholarship
                </a>
                <a
                  href="#final-cta"
                  className="rounded-[10px] border border-[#cccdd8] px-4 py-3 text-[16px] font-semibold leading-6 text-[#00063d] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-colors hover:bg-[#fafafa]"
                  style={{ backgroundImage: SHEEN_WHITE }}
                >
                  Check guild
                </a>
              </div>
            </div>

            <div className="relative h-[300px] w-full flex-1 overflow-hidden md:h-[508px]">
              <img
                src="/assets/scholarship/graduate-illustration.png"
                alt="ChessCurve scholarship award"
                className="absolute left-1/2 top-1/2 h-[360px] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 object-contain md:h-[547px] md:w-[684px]"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
