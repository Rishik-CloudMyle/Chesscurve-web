import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";
import { Accent, Heading } from "./shared";

/* Figma "Structured Chess Education" (desktop 6311:1355, mobile 6311:16669):
   heading box with the graduate bot on the left (desktop), the eight rising
   semester bars with their medals, and the "What You Get" chip card. Phones
   drop the bars for a two-column medal grid. */

const STAGES = [
  { title: "Semester 1", sub: "Foundation", bar: 93, color: "#adedcb" },
  { title: "Semester 2", sub: "Foundation", bar: 110, color: "#adedcb" },
  { title: "Semester 3", sub: "Development", bar: 131, color: "#ffdba5" },
  { title: "Semester 4", sub: "Development", bar: 149, color: "#ffdba5" },
  { title: "Semester 5", sub: "Advanced", bar: 168, color: "#ffe587" },
  { title: "Semester 6", sub: "Advanced", bar: 184, color: "#ffe587" },
  { title: "Graduation", sub: "Certificate", bar: 197, color: "#bcceff" },
  { title: "Post-Graduation", sub: "4 semesters", bar: 212, color: "#e6d0ff" },
];

const CHIPS = [
  { label: "6-Semester Graduation Program", bg: "#f9f4ff", fg: "#9c33ff" },
  { label: "4-Semester Post-Graduation Program", bg: "#fff8ec", fg: "#ff6800" },
  { label: "Semester Curriculum & Books", bg: "#eef2ff", fg: "#1b38f5" },
  { label: "Regular Assessments", bg: "#f9f4ff", fg: "#9c33ff" },
  { label: "Graduation Milestones & Certificates", bg: "#fef1f9", fg: "#ec1380" },
];

function Label({ title, sub }: { title: string; sub: string }) {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-1 overflow-hidden whitespace-nowrap border-2 border-white bg-white/70 py-1 text-center lg:p-1">
      <p className="text-[18px] font-medium leading-6 tracking-[-0.01em] text-[#0b0b0b] lg:leading-7">{title}</p>
      <p className="text-[14px] leading-[18px] text-[#535353] lg:leading-5">{sub}</p>
    </div>
  );
}

export default function ClearPath() {
  return (
    <section id="structured" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        {/* graduate bot (desktop) — Figma group at x153 / y69 of the 1512 frame (the container starts at x92) */}
        <div aria-hidden className="pointer-events-none absolute left-[61.4px] top-[68.7px] hidden h-[277px] w-[306px] xl:block">
          <img decoding="async"
            src="/assets/why/path-bot-shadow.svg"
            alt=""
            className="absolute left-[126.6px] top-[213.8px] h-[26.8px] w-[134px] max-w-none -rotate-[5.65deg]"
          />
          <img decoding="async"
            src="/assets/why/path-bot.webp"
            alt=""
            className="absolute left-[11.6px] top-[13.3px] h-[250.2px] w-[283.1px] max-w-none -rotate-[5.65deg]"
          />
        </div>

        <div className="flex flex-col items-center gap-10 pb-4 pt-12 lg:gap-14 lg:pb-10 lg:pt-20">
          <Reveal className="flex w-full justify-center">
            <Heading
              eyebrow="Structured Chess Education"
              title={
                <>
                  A Clear Path. <Accent>Every Semester Has a Purpose.</Accent>
                </>
              }
              text="Students follow a structured Graduation and Post-Graduation pathway with stages, assessments, and milestones."
            />
          </Reveal>

          {/* desktop: rising bars */}
          <Reveal className="hidden h-[312px] w-full items-end gap-4 px-4 xl:flex">
            {STAGES.map((s, i) => (
              <div key={s.title} className="relative flex min-w-0 flex-1 flex-col items-start justify-end gap-4">
                <div
                  className="w-full rounded-t-[24px] border-2 border-white"
                  style={{
                    height: s.bar,
                    backgroundImage: `linear-gradient(90deg,rgba(255,255,255,0.3),rgba(255,255,255,0.3)),linear-gradient(90deg,${s.color},${s.color})`,
                  }}
                />
                <Label {...s} />
                <img decoding="async"
                  src={`/assets/why/medal-${i + 1}.webp`}
                  alt=""
                  aria-hidden
                  className="absolute left-1/2 top-[-23px] h-[63px] w-[69px] max-w-none -translate-x-1/2"
                />
              </div>
            ))}
          </Reveal>

          {/* phone / tablet: medal grid */}
          <Reveal className="grid w-full grid-cols-2 gap-3 px-4 pt-4 md:grid-cols-4 xl:hidden">
            {STAGES.map((s, i) => (
              <div key={s.title} className="flex flex-col items-center gap-1">
                <img decoding="async" src={`/assets/why/medal-${i + 1}.webp`} alt="" aria-hidden className="h-[47px] w-[51px]" />
                <Label {...s} />
              </div>
            ))}
          </Reveal>

          <Reveal className="w-full px-4">
            <div className="flex w-full flex-col gap-2 overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white p-4 lg:gap-4 lg:p-6">
              <p className="text-center text-[18px] font-medium leading-7 tracking-[-0.01em] text-[#0b0b0b] lg:text-[20px]">What You Get</p>
              <ul className="flex flex-wrap items-center justify-center gap-3 lg:gap-4 lg:px-16">
                {CHIPS.map((c) => (
                  <li
                    key={c.label}
                    className="flex items-center gap-2.5 whitespace-nowrap rounded-[10px] px-3 py-1.5 text-[14px] font-medium leading-[18px] lg:text-[15px] lg:leading-5"
                    style={{ backgroundColor: c.bg, color: c.fg }}
                  >
                    <span aria-hidden className="ml-[9px] size-[4px] rounded-full bg-current" />
                    {c.label}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
