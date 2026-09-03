import Reveal from "@/lib/Reveal";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "Program Page" hero (node 5273:1182): eyebrow + two-tone headline +
   paragraph + orange / white CTAs, over a chessboard band carrying a
   browser-framed dashboard mockup, the mascot and an orange blob. */

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

const CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23f2f2f2'/%3E%3Crect y='80' width='80' height='80' fill='%23f2f2f2'/%3E%3C/svg%3E\")";

export default function ProgramHero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#fcfcfc]">
      <div className="mx-auto flex w-full max-w-[1328px] flex-col items-center px-6">
        <Reveal className="flex max-w-[640px] flex-col items-center gap-5 px-2 pb-8 pt-14 text-center sm:pt-20">
          <SectionEyebrow tone="purple">ChessCurve Programs</SectionEyebrow>
          <h1 className="flex flex-col text-[34px] font-medium leading-[1.12] tracking-[-1.2px] text-[#0b0b0b] sm:text-[48px] sm:tracking-[-1.5px] lg:text-[56px] lg:leading-[1.08]">
            <span>From first move</span>
            <span>
              to{" "}
              <span
                className="bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                Grandmaster.
              </span>
            </span>
          </h1>
          <p className="max-w-[560px] text-[17px] leading-7 tracking-[-0.18px] text-[#535353] sm:text-[18px]">
            A complete academic pathway in chess, with semester-based learning, AI-powered insights,
            expert coaching, assessments, and real milestones.
          </p>
          <div className="flex w-full max-w-[380px] flex-col items-stretch gap-3 pt-2 sm:w-auto sm:max-w-none sm:flex-row">
            <a
              href="#reserve"
              className="rounded-[10px] border border-white/[0.12] px-5 py-3 text-center text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99]"
              style={{ backgroundImage: SHEEN_ORANGE }}
            >
              Start your free sessions
            </a>
            <a
              href="#programs"
              className="rounded-[10px] border border-[#d3d3d3] bg-white px-5 py-3 text-center text-[16px] font-semibold leading-6 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-colors hover:bg-[#fafafa]"
            >
              Explore the programs
            </a>
          </div>
        </Reveal>
      </div>

      {/* dashboard mock band */}
      <div className="relative mt-4 border-y border-[#e5e5e5]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ backgroundImage: CHESS, backgroundSize: "160px 160px", backgroundAttachment: "fixed", backgroundPosition: "center top" }}
        />
        <div className="relative mx-auto w-full max-w-[1120px] px-6 pb-0 pt-10">
          <div
            aria-hidden
            className="pointer-events-none absolute right-[3%] top-[34%] hidden size-[120px] rounded-full bg-[#ff6800]/85 blur-[2px] sm:block"
          />
          <img
            src="/assets/bot/bot-mascot.png"
            alt=""
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-[1%] z-10 hidden w-[16%] max-w-[150px] drop-shadow-[0_18px_22px_rgba(0,0,0,0.22)] sm:block"
          />
          <div className="relative mx-auto flex w-full max-w-[900px] flex-col overflow-hidden rounded-t-[12px] border border-[#e6e6e6] border-b-0 bg-white shadow-[0px_24px_48px_-16px_rgba(0,0,0,0.18)]">
            <div className="flex items-center gap-3 border-b border-[#e6e6e6] bg-white/70 px-3 py-2">
              <span className="flex gap-1.5">
                <span className="size-2 rounded-full bg-[#ee6a5f]" />
                <span className="size-2 rounded-full bg-[#f4be50]" />
                <span className="size-2 rounded-full bg-[#22c55e]" />
              </span>
              <span className="flex flex-1 items-center rounded-[3px] bg-[#f2f2f2] px-2 py-1 text-[8px] text-[#4c4c4c]">
                www.chesscurve.com/dashboard
              </span>
            </div>
            <img
              src="/assets/ai-classroom/tabs/dashboard.png"
              alt="ChessCurve program dashboard"
              className="w-full object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
