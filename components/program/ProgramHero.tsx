import Reveal from "@/lib/Reveal";
import LeadCTA from "../LeadCTA";
import PageGrid from "../PageGrid";
import { Container } from "../ui";

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";

const CHESS_GRID =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Crect x='40' width='40' height='40' fill='%23f5f5f7'/%3E%3Crect y='40' width='40' height='40' fill='%23f5f5f7'/%3E%3C/svg%3E\")";

export default function ProgramHero() {
  const FILES = ["A", "B", "C", "D", "E", "F", "G", "H", "A", "B", "C", "D", "E", "F", "G", "H"];
  const RANKS = ["1", "2", "3", "4", "5", "6", "7", "8"];

  return (
    <section id="top" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} topRule bottomRule mobileGutter />

      {/* Same frame as the About hero: heading, then the media band sitting
         between the column rails — not full-bleed. */}
      <Container className="relative" mobileGutter>
        <div className="flex w-full flex-col items-center gap-12 pt-12 lg:gap-16 lg:pt-20">
          <Reveal className="flex max-w-[720px] flex-col items-center gap-5 px-2 text-center">
            {/* Eyebrow Pill */}
            <div className="inline-flex items-center rounded-full bg-[#9c33ff] px-4 py-1.5 shadow-[0px_4px_16px_rgba(156,51,255,0.35)]">
              <span className="text-[13px] font-semibold text-white">ChessCurve Programs</span>
            </div>

            {/* Heading */}
            <h1 className="flex flex-col text-[36px] font-medium leading-[1.12] tracking-[-1.5px] text-[#0b0b0b] sm:text-[50px] lg:text-[60px] lg:leading-[1.08]">
              <span>From First Move to</span>
              <span
                className="bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent font-normal"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                Grandmaster
              </span>
            </h1>

            <p className="max-w-[580px] text-[16px] leading-7 tracking-[-0.18px] text-[#535353] sm:text-[18px]">
              A complete academic pathway in chess, with semester-based learning, AI-powered insights,
              expert coaching, assessments, and real milestones.
            </p>

            {/* CTA Buttons */}
            <div className="flex w-full max-w-[400px] flex-col items-stretch gap-3 pt-2 sm:w-auto sm:max-w-none sm:flex-row">
              <LeadCTA
                plan="program-hero"
                className="rounded-[10px] border border-white/[0.12] px-6 py-3.5 text-center text-[15px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99]"
                style={{ backgroundImage: SHEEN_ORANGE }}
              >
                Start your free sessions
              </LeadCTA>
              <a
                href="#journey"
                className="rounded-[10px] border border-[#d3d3d3] bg-white px-6 py-3.5 text-center text-[15px] font-semibold leading-6 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.1)] transition-colors hover:bg-[#fafafa]"
              >
                Explore the programs
              </a>
            </div>
          </Reveal>

          {/* Chessboard & Coordinates frame — clipped to the column so the blob
             and mascot can't spill past the rails */}
          <div className="relative w-full overflow-hidden">
            {/* Checkered pattern background, with the band's four hairlines
               redrawn above it (the board plane would otherwise hide the rails) */}
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div
                className="absolute inset-0 opacity-70"
                style={{ backgroundImage: CHESS_GRID, backgroundSize: "80px 80px", backgroundPosition: "center top" }}
              />
              <span className="absolute inset-x-0 top-0 h-px bg-[#e6e6e6]" />
              <span className="absolute inset-x-0 bottom-0 h-px bg-[#e6e6e6]" />
              <span className="absolute inset-y-0 left-0 w-px bg-[#e6e6e6]" />
              <span className="absolute inset-y-0 right-0 w-px bg-[#e6e6e6]" />
            </div>

            {/* Top File Coordinates */}
            <div className="relative hidden w-full justify-around border-b border-[#e6e6e6]/60 px-8 py-1.5 text-[11px] font-medium text-[#8c8c8c] sm:flex">
              {FILES.map((f, i) => (
                <span key={i} className="w-8 text-center">{f}</span>
              ))}
            </div>

            {/* Inner container with side rank coordinates */}
            <div className="relative mx-auto flex w-full items-center px-4 pb-0 pt-6 lg:px-6">
              {/* Left Rank Coordinates */}
              <div className="hidden flex-col justify-between self-stretch py-12 pr-4 text-[11px] font-medium text-[#8c8c8c] lg:flex">
                {RANKS.map((r) => (
                  <span key={r}>{r}</span>
                ))}
              </div>

              {/* Browser frame container */}
              <div className="relative mx-auto w-full max-w-[1020px]">
                {/* Orange organic accent blob behind right side */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute -right-6 top-[28%] z-0 size-[140px] rounded-full bg-[#ff7a1a] opacity-90 blur-[1px] sm:-right-8 sm:size-[190px] lg:-right-12 lg:size-[240px]"
                />

                {/* Browser Window Mockup */}
                <div className="relative z-10 mx-auto flex w-full flex-col overflow-hidden rounded-t-[16px] border border-[#e6e6e6] border-b-0 bg-white shadow-[0px_25px_60px_-15px_rgba(0,0,0,0.18)]">
                  {/* Browser chrome header bar */}
                  <div className="flex items-center justify-between border-b border-[#e6e6e6] bg-[#fbfbfb] px-3.5 py-2.5">
                    {/* Window control dots + Nav */}
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1.5">
                        <span className="size-2.5 rounded-full bg-[#ee6a5f]" />
                        <span className="size-2.5 rounded-full bg-[#f4be50]" />
                        <span className="size-2.5 rounded-full bg-[#22c55e]" />
                      </div>
                      <div className="hidden items-center gap-1.5 text-[#888] sm:flex">
                        <span className="cursor-default text-xs">&lt;</span>
                        <span className="cursor-default text-xs">&gt;</span>
                      </div>
                    </div>

                    {/* URL Bar */}
                    <div className="flex w-[260px] sm:w-[380px] items-center justify-center gap-1.5 rounded-[6px] border border-[#e5e5e5] bg-[#f0f0f2] px-3 py-1 text-[11px] text-[#444]">
                      <svg className="size-3 text-[#666]" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
                      </svg>
                      <span className="truncate font-normal">www.ChessCurve.com/dashboard</span>
                    </div>

                    {/* Right utility icons */}
                    <div className="flex items-center gap-2 text-[#777]">
                      <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8m-4-6l-4-4-4 4m4-4v13" />
                      </svg>
                      <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 4v16m8-8H4" />
                      </svg>
                    </div>
                  </div>

                  {/* Dashboard Content Screenshot */}
                  <div className="relative w-full bg-[#f8f9fa]">
                    <img
                      src="/assets/ai-classroom/tabs/dashboard.png"
                      alt="ChessCurve Student Dashboard showing Priya's progress, Current Semester 02, Avg Accuracy 75%, and Chapter 1 Pins & Skewers"
                      className="w-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Mascot Robot Cheeku overlapping bottom-left */}
                <div className="pointer-events-none absolute -bottom-6 -left-4 sm:-bottom-8 sm:-left-6 lg:-bottom-10 lg:-left-10 z-20 w-[120px] sm:w-[170px] lg:w-[220px]">
                  <img
                    src="/assets/bot/bot-mascot.png"
                    alt="Cheeku mascot robot in graduation cap"
                    className="block h-auto w-full drop-shadow-[0_20px_25px_rgba(0,0,0,0.35)]"
                  />
                </div>
              </div>

              {/* Right Rank Coordinates */}
              <div className="hidden flex-col justify-between self-stretch py-12 pl-4 text-[11px] font-medium text-[#8c8c8c] lg:flex">
                {RANKS.map((r) => (
                  <span key={r}>{r}</span>
                ))}
              </div>
            </div>

            {/* Bottom File Coordinates */}
            <div className="relative hidden w-full justify-around border-t border-[#e6e6e6]/60 px-8 py-1.5 text-[11px] font-medium text-[#8c8c8c] sm:flex">
              {FILES.map((f, i) => (
                <span key={i} className="w-8 text-center">{f}</span>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
