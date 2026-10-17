import Reveal from "@/lib/Reveal";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { PanelSection } from "./shared";

/* Figma "One Ecosystem. Zero Fragmentation.": a #f5f5f5 panel holding one
   white comparison card — "Traditional Learning" (grey x-marks and the
   parent's question, with the design's illustration) beside the orange
   ChessCurve card. Mobile stacks the two. */

const TRADITIONAL = [
  "Random online classes",
  "Limited progress visibility",
  "External practice tools",
  "Separate tournament platforms",
  "Limited parent visibility",
  "Disconnected learning",
];

const CHESSCURVE = [
  "Structured Digital Classroom",
  "AI-powered progress insights",
  "Integrated Practice & Puzzle Zone",
  "Built-in Tournament Experience",
  "Dedicated Parent Dashboard",
  "One Connected Ecosystem",
];

function XMark() {
  return (
    <svg viewBox="0 0 20 20" className="size-5 shrink-0" aria-hidden>
      <circle cx="10" cy="10" r="10" fill="#e3e3e3" />
      <path d="M7 7l6 6M13 7l-6 6" stroke="#9a9a9a" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function WhiteCheck() {
  return (
    <svg viewBox="0 0 24 24" className="size-6 shrink-0" aria-hidden>
      <path
        d="M12 1.5l2.4 1.8 3-.2.9 2.9 2.5 1.7-.9 2.9.9 2.9-2.5 1.7-.9 2.9-3-.2L12 20.5l-2.4-1.8-3 .2-.9-2.9-2.5-1.7.9-2.9-.9-2.9 2.5-1.7.9-2.9 3 .2L12 1.5z"
        fill="#fff"
        transform="translate(0 1)"
      />
      <path d="M8.2 12.4l2.5 2.5 5-5.2" stroke="#0b0b0b" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Connected() {
  return (
    <PanelSection className="bg-[#f5f5f5]">
      <div className="px-2 pb-8 pt-12 lg:px-16 lg:pb-20 lg:pt-20">
        <Reveal>
          <SectionHeading
            tone="purple"
            eyebrow="One Ecosystem. Zero Fragmentation."
            title={
              <>
                Everything Connected. Nothing <SerifAccent block={false} className="pb-[0.14em] -mb-[0.14em]">Fragmented.</SerifAccent>
              </>
            }
            description="ChessCurve brings classes, practice, tournaments, and progress together in one place."
          />
        </Reveal>

        <Reveal className="mx-auto mt-8 flex w-full max-w-[985px] flex-col overflow-hidden rounded-[24px] border border-[#ececec] bg-white p-2 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.12)] lg:mt-[60px] lg:flex-row lg:p-3">
          {/* traditional */}
          <div className="flex-1 px-4 pb-4 pt-6 lg:px-8 lg:pb-8 lg:pt-12">
            <p className="text-[16px] leading-6 text-[#535353]">With other platform</p>
            <p className="mt-2 text-[20px] font-medium leading-7 text-[#0b0b0b]">Traditional Learning</p>
            <div className="my-6 h-px w-full bg-[#e6e6e6]" />
            <ul className="flex flex-col gap-5 text-[15px] leading-5 text-[#0b0b0b]">
              {TRADITIONAL.map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <XMark />
                  {t}
                </li>
              ))}
            </ul>
            <div className="relative mt-9 flex min-h-[138px] items-center overflow-hidden rounded-[20px] bg-[#fff4e0] px-6">
              <div className="relative z-10 max-w-[160px] sm:max-w-[190px]">
                <p className="text-[12px] font-semibold uppercase leading-4 text-[#f5a300]">Parents Questions</p>
                <p className="mt-2 font-hand text-[16px] leading-[22px] text-[#0b0b0b] sm:text-[18px] sm:leading-6">Why is everything separate?</p>
              </div>
              <img decoding="async"
                src="/assets/technology/parent-question.png"
                alt="A parent looking at her phone, confused"
                className="absolute bottom-0 right-1 w-[104px] sm:right-3 sm:w-[150px]"
              />
            </div>
          </div>

          {/* chesscurve */}
          <div className="rounded-[20px] bg-[linear-gradient(180deg,#ff812a_0%,#ff6902_100%)] px-5 pb-8 pt-6 text-white lg:w-[469px] lg:shrink-0 lg:px-8 lg:pb-12 lg:pt-8">
            {/* white tile, orange logomark inset — same treatment as /about and /why-chesscurve */}
            <span className="flex size-16 items-center justify-center rounded-[20px] bg-white" role="img" aria-label="ChessCurve">
              <img decoding="async" src="/assets/brand/logo-icon.webp" alt="" className="size-12" />
            </span>
            <p className="mt-9 text-[16px] leading-6 text-white/85">With ChessCurve</p>
            <p className="mt-2 text-[20px] font-semibold leading-7">ChessCurve</p>
            <div className="my-6 h-px w-full bg-white/25" />
            <ul className="flex flex-col gap-4 text-[16px] leading-6">
              {CHESSCURVE.map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <WhiteCheck />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </PanelSection>
  );
}
