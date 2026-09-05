import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";

/* Figma "About us" / "Hero Section" (node 5172:8680): eyebrow + two-tone
   headline + supporting line on a PLAIN background, then a hairline
   separator, three fact pills, and — only from there down — a chessboard
   band framing the full-bleed photo and the floating hand-written quote
   card. The checker never runs behind the header copy in Figma. */

const PILLS = [
  { label: "Ages 5+", bg: "#f9f4ff", color: "#9c33ff" },
  { label: "Beginner to Advanced", bg: "#fff8ec", color: "#ff6800" },
  { label: "All Skill Levels", bg: "#eef2ff", color: "#1b38f5" },
];

export default function AboutHero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#fcfcfc] pt-6">
      <PageGrid chessboard={false} topRule />

      <div className="relative mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-6">
        <Reveal className="mx-auto flex max-w-[808px] flex-col items-center gap-5 px-2 pb-10 pt-16 text-center sm:px-10">
          <span
            className="rounded-[999px] border border-white px-3 py-1.5 text-[15px] font-medium leading-5 text-white shadow-[0px_49px_14px_rgba(0,0,0,0),0px_31px_13px_rgba(0,0,0,0.01),0px_18px_11px_rgba(0,0,0,0.03),0px_8px_8px_rgba(0,0,0,0.04),0px_2px_4px_rgba(0,0,0,0.05)]"
            style={{
              backgroundImage:
                "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)",
            }}
          >
            About ChessCurve
          </span>

          <div className="flex flex-col items-center gap-4 px-4 sm:px-8">
            <h1 className="flex flex-col text-[30px] font-medium leading-[1.15] tracking-[-1.2px] text-[#0b0b0b] sm:text-[44px] sm:leading-[1.1] md:text-[56px] md:leading-[1.08] lg:text-[64px] lg:leading-[70px] lg:tracking-[-1.92px]">
              <span>The world&apos;s first digital</span>
              <span
                className="bg-[linear-gradient(131deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                Chess University
              </span>
            </h1>
            <p className="max-w-[620px] text-[15px] leading-7 tracking-[-0.18px] text-[#535353] sm:text-[17px] md:text-[18px] md:leading-[28px]">
              ChessCurve sets a new chess education standard with structured learning, expert
              coaching, advanced tech, and AI insights in one platform.
            </p>
          </div>

          <div className="h-px w-[160px] bg-line" />

          <div className="flex flex-wrap items-center justify-center gap-2">
            {PILLS.map((p) => (
              <span
                key={p.label}
                className="rounded-[10px] px-3 py-1.5 text-[14px] font-medium leading-5"
                style={{ backgroundColor: p.bg, color: p.color }}
              >
                {p.label}
              </span>
            ))}
          </div>
        </Reveal>

        {/* checker band — scoped to the photo + quote block only */}
        <Reveal delay={0.1} className="relative flex flex-col items-center gap-6 px-2 pb-16 pt-10 sm:pb-20">
          <PageGrid chessboard rails={false} />

          <div className="relative h-[280px] w-full overflow-hidden rounded-[16px] border border-line bg-white sm:h-[380px] lg:h-[600px]">
            <img
              src="/assets/about/hero-photo.png"
              alt="A student practising chess alongside a laptop, part of the ChessCurve digital classroom"
              className="size-full object-cover"
            />
          </div>

          <div className="relative w-full max-w-[480px] rounded-[16px] border border-line bg-white p-6 text-center shadow-[0px_88px_12.5px_rgba(0,0,0,0),0px_56px_11px_rgba(0,0,0,0),0px_32px_9.5px_rgba(0,0,0,0.01),0px_14px_7px_rgba(0,0,0,0.02),0px_4px_4px_rgba(0,0,0,0.02)]">
            <p className="font-hand text-[16px] leading-5 text-[#0b0b0b]">
              We transform chess from a casual class into a clear academic journey, where students
              don&apos;t just attend lessons. They learn, progress, compete, and graduate.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
