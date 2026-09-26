import Reveal from "@/lib/Reveal";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { DARK_BOARD, PanelSection } from "./shared";

/* Figma "Built Around Real Learning Needs": dark panel, board fading behind
   the heading, three 268px circles (1px rim + hard 5px crescent below) tied
   by thin lines into the orange "Result" card. Mobile stacks the circles
   with a single line into the card. */

const CIRCLES = [
  { title: "Coaches", items: ["Experience", "Judgment", "Mentorship", "Human Connection"], fill: "#f1e5ff", rim: "#9840e8", drop: "#7c0ee0", color: "#7c0ee0" },
  { title: "Technology", items: ["Data", "Consistency", "Accessibility", "Visibility"], fill: "#fff3c6", rim: "#d9761f", drop: "#b64f05", color: "#b64f05" },
  { title: "AI", items: ["Analysis", "Insights", "Personalized Feedback"], fill: "#fee5f5", rim: "#e0368a", drop: "#cc0865", color: "#cc0865" },
];

function Circle({ c }: { c: (typeof CIRCLES)[number] }) {
  return (
    <div
      className="flex size-[236px] shrink-0 flex-col items-center justify-center rounded-full border px-5 text-center lg:size-[268px] lg:px-[66px]"
      style={{ backgroundColor: c.fill, borderColor: c.rim, boxShadow: `0 5px 0 ${c.drop}` }}
    >
      <p className="text-[20px] font-medium uppercase leading-7" style={{ color: c.color }}>
        {c.title}
      </p>
      <ul className="mt-2 flex flex-col gap-1 text-[17px] leading-7 text-[#404040] lg:gap-2 lg:text-[18px]">
        {c.items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

function Result() {
  return (
    <div className="w-full max-w-[494px] rounded-[24px] bg-[linear-gradient(180deg,#ff822c_0%,#ff6c07_100%)] px-4 py-4 text-center text-white lg:py-6">
      <p className="text-[15px] uppercase leading-5 text-white/85 lg:text-[18px] lg:leading-6">Result</p>
      <p className="mt-1 text-[20px] leading-7 tracking-[-0.02em] lg:mt-2 lg:text-[32px] lg:leading-9">A Smarter Way to Learn Chess</p>
    </div>
  );
}

export default function Purpose() {
  return (
    <PanelSection className="bg-[#0b0b0b]">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{ backgroundImage: DARK_BOARD, backgroundSize: "auto, 160px 160px", backgroundPosition: "left top" }}
      />
      <div className="relative px-4 pb-12 pt-12 lg:px-16 lg:pb-[79px] lg:pt-20">
        <Reveal>
          <SectionHeading
            tone="pink"
            eyebrow="Built Around Real Learning Needs"
            onDark
            title={
              <>
                Technology With a <SerifAccent block={false} className="pb-[0.14em] -mb-[0.14em]">Purpose.</SerifAccent>
              </>
            }
            description="ChessCurve technology isn't designed to replace coaches. It is designed to make coaching and learning better."
          />
        </Reveal>

        {/* desktop: row of circles, joined by lines into the result card */}
        <Reveal className="mx-auto mt-[90px] hidden w-[886px] max-w-full flex-col items-center lg:flex">
          <div className="flex w-full justify-between">
            {CIRCLES.map((c) => (
              <Circle key={c.title} c={c} />
            ))}
          </div>
          <svg aria-hidden viewBox="0 0 886 172" className="h-auto w-full" fill="none">
            <path d="M116 4V109H770V4M443 4V170" stroke="#e6e6e6" strokeWidth="1" />
            <path d="M439 165l4 5 4-5" stroke="#e6e6e6" strokeWidth="1" />
          </svg>
          <Result />
        </Reveal>

        {/* mobile / tablet: stacked */}
        <Reveal className="mt-10 flex flex-col items-center gap-10 lg:hidden">
          {CIRCLES.map((c) => (
            <Circle key={c.title} c={c} />
          ))}
          <div className="-mt-10 flex w-full flex-col items-center">
            <svg aria-hidden viewBox="0 0 10 74" className="h-[74px] w-[10px]" fill="none">
              <path d="M5 0v72M1 67l4 5 4-5" stroke="#e6e6e6" />
            </svg>
            <Result />
          </div>
        </Reveal>
      </div>
    </PanelSection>
  );
}
