import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";

/* Figma "About us" / "Coaches section" (node 5188:2014): two equal-height
   Vision + Mission cards over a faint chessboard, then a "We Believe"
   pull-quote flanked by the same coloured chess pieces used on the Hero
   stage. Card icons are the real Figma exports, not emoji stand-ins.

   The chessboard isn't flat — Figma fades it out (a solid #fcfcfc wash
   painted over it) starting a little past the cards, so the grid never
   reaches all the way down to the quote/pieces at the bottom. */
const CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23f5f5f5'/%3E%3Crect y='80' width='80' height='80' fill='%23f5f5f5'/%3E%3C/svg%3E\")";

const CARDS = [
  {
    icon: "/assets/about/icon-vision.svg",
    eyebrow: "OUR VISION",
    eyebrowColor: "#9c33ff",
    title: "Build the world's leading Digital Chess University",
    body: "Where every child has a clear path to learn, grow, and achieve their chess dreams.",
  },
  {
    icon: "/assets/about/icon-mission.svg",
    eyebrow: "OUR MISSION",
    eyebrowColor: "#ec1380",
    title: "Provide clear, measurable, and accessible chess lessons.",
    body: "Expert coaching, innovative tech, and a top curriculum make learning accessible.",
  },
];

export default function VisionMission() {
  return (
    <section className="relative overflow-hidden bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto flex w-full max-w-[1328px] lg:w-[87.8%] flex-col items-center gap-16 px-6 py-16 sm:py-20">
        {/* chessboard fade — confined to the same 1280px column as the rails,
           not full-bleed, so it stops exactly at the border lines */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 inset-x-6"
          style={{
            backgroundImage: `linear-gradient(to bottom, rgba(252,252,252,0) 0%, rgba(252,252,252,0) 40%, #fcfcfc 62%), ${CHESS}`,
            backgroundSize: "auto, 160px 160px",
          }}
        />
        <Reveal
          stagger
          className="mx-auto grid w-full max-w-[736px] gap-6 sm:grid-cols-2"
        >
          {CARDS.map((c) => (
            <div
              key={c.eyebrow}
              className="flex flex-col gap-16 rounded-[16px] border border-[#e6e6e6] bg-white p-8 shadow-[0px_134px_38px_rgba(0,0,0,0),0px_86px_34px_rgba(0,0,0,0),0px_48px_29px_rgba(0,0,0,0.01),0px_21px_21px_rgba(0,0,0,0.02),0px_5px_12px_rgba(0,0,0,0.02)] sm:gap-[120px]"
            >
              <img src={c.icon} alt="" className="size-16 object-contain" />
              <div className="flex flex-col gap-3 text-left">
                <p className="text-[12px] font-semibold uppercase tracking-[0.48px]" style={{ color: c.eyebrowColor }}>
                  {c.eyebrow}
                </p>
                <p className="text-[22px] font-medium leading-[1.25] tracking-[-0.72px] text-[#0b0b0b] sm:text-[24px] sm:leading-[28px]">
                  {c.title}
                </p>
                <p className="text-[16px] leading-6 text-[#535353]">{c.body}</p>
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.1} className="flex items-center justify-center gap-6 sm:gap-10">
          <div className="hidden shrink-0 items-end gap-2 sm:flex">
            <img src="/assets/hero/pieces/left-a.png" alt="" className="w-[54px]" />
            <img src="/assets/hero/pieces/left-b.png" alt="" className="w-[44px]" />
            <img src="/assets/hero/pieces/left-c.png" alt="" className="w-[38px]" />
          </div>

          <div className="flex max-w-[768px] flex-col items-center gap-5 px-4 text-center sm:px-10">
            <span
              className="rounded-[999px] border border-white/[0.12] px-3 py-1.5 text-[15px] font-medium leading-5 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)",
              }}
            >
              We Believe
            </span>
            <p className="text-[24px] font-medium leading-[1.15] tracking-[-0.72px] text-[#0b0b0b] sm:text-[32px] sm:leading-9 sm:tracking-[-0.96px]">
              &ldquo;Chess is more than a game. It&apos;s a way to build sharper minds, stronger
              character, and better decision-makers.&rdquo;
            </p>
          </div>

          <div className="hidden shrink-0 items-end gap-2 sm:flex">
            <img src="/assets/hero/pieces/right-f.png" alt="" className="w-[38px]" />
            <img src="/assets/hero/pieces/right-e.png" alt="" className="w-[44px]" />
            <img src="/assets/hero/pieces/right-d.png" alt="" className="w-[54px]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
