import Reveal from "@/lib/Reveal";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { PanelSection } from "./shared";

/* Figma "Three Experiences. One Journey": a #f5f5f5 panel with three white
   cards (1118 wide) — a copy column beside the tinted dashboard panel (the
   design's art, desktop and mobile crops). The parent card mirrors on
   desktop; on mobile every card runs copy first, panel second. */

const CARDS = [
  {
    key: "student",
    label: "Student",
    color: "#9c33ff",
    title: "Everything a Student Needs to Learn and Improve.",
    check: "/assets/pricing/check-purple.svg",
    items: ["Live Chess Classroom", "Puzzles & Practice", "Homework", "AI Feedback", "Tournaments", "Achievements & Badges", "Progress Tracking", "24/7 cheeku", "AI reports", "Leaderboards"],
    note: null,
    reversed: false,
    h: 524,
  },
  {
    key: "parent",
    label: "Parent",
    color: "#ec1380",
    title: "Complete Visibility Into Your Child's Journey.",
    check: "/assets/pricing/check-pink.svg",
    items: ["Performance Reports", "Attendance", "Class Recordings", "Assessments", "Homework", "Achievements", "Progress Insights", "Parent–Mentor Communication"],
    note: "Know Where Your Child Is. Know Where They're Going.",
    reversed: true,
    h: 524,
  },
  {
    key: "coach",
    label: "Coach",
    color: "#ff6800",
    title: "Powerful Tools to Coach Smarter.",
    check: "/assets/pricing/check-orange.svg",
    items: ["Student Management", "Live Coaching Tools", "Attendance", "Performance Analytics", "Assessments", "Homework", "Feedback & Evaluation", "Class Management"],
    note: "Better Data. Better Coaching. Better Outcomes.",
    reversed: false,
    h: 504,
  },
];

export default function BuiltFor() {
  return (
    <PanelSection className="bg-[#f5f5f5]">
      <div className="px-2 pb-8 pt-12 lg:px-16 lg:pb-20 lg:pt-20">
        <Reveal>
          <SectionHeading
            tone="purple"
            eyebrow="Three Experiences. One Journey"
            title={
              <>
                Built for
                <SerifAccent className="pb-[0.14em] -mb-[0.14em]">Students. Parents. Coaches.</SerifAccent>
              </>
            }
            description="ChessCurve gives each member of the learning ecosystem a dedicated experience."
          />
        </Reveal>

        <div className="mx-auto mt-8 flex w-full max-w-[1118px] flex-col gap-6 lg:mt-[60px]">
          {CARDS.map((c) => (
            <Reveal
              key={c.key}
              className={`flex w-full overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white max-lg:flex-col ${
                c.reversed ? "lg:flex-row-reverse" : "lg:flex-row"
              }`}
            >
              <div className="flex min-w-0 flex-1 flex-col px-4 pb-6 pt-6 lg:px-10 lg:pt-10">
                <p className="text-[14px] font-medium uppercase leading-5" style={{ color: c.color }}>
                  {c.label}
                </p>
                <h3 className="mt-4 max-w-[400px] text-[20px] font-medium leading-7 tracking-[-0.02em] text-[#0b0b0b] lg:mt-5 lg:text-[24px] lg:leading-[28px] lg:tracking-[-0.03em]">
                  {c.title}
                </h3>
                <ul className="mt-6 flex flex-col gap-2 text-[16px] leading-6 text-[#0b0b0b] lg:mt-10 lg:text-[17px]">
                  {c.items.map((it) => (
                    <li key={it} className="flex items-center gap-3">
                      <img decoding="async" src={c.check} alt="" className="size-6 shrink-0" />
                      {it}
                    </li>
                  ))}
                </ul>
                {c.note && (
                  <p className="mt-6 max-w-[380px] font-hand text-[15px] leading-5 lg:text-[16px]" style={{ color: c.color }}>
                    {c.note}
                  </p>
                )}
              </div>

              <div className="shrink-0 p-2 lg:w-[560px]">
                <img decoding="async"
                  src={`/assets/technology/panel-${c.key}.webp`}
                  alt={`The ChessCurve ${c.label.toLowerCase()} dashboard`}
                  width={544}
                  height={c.h}
                  className="hidden h-auto w-full rounded-[8px] lg:block"
                />
                <img decoding="async"
                  src={`/assets/technology/m-panel-${c.key}.webp`}
                  alt={`The ChessCurve ${c.label.toLowerCase()} dashboard`}
                  width={324}
                  height={366}
                  className="h-auto w-full rounded-[8px] lg:hidden"
                />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </PanelSection>
  );
}
