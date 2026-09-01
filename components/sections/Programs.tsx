import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";

/* Figma "Programs" section (node 816:5965), 1512 × 1621.
   Page background #fcfcfc, column rails + a bottom hairline (no chessboard).
   A centred header, two full-width program cards (white, #e5e6ec border,
   16px radius) each pairing a text column with a tinted stat panel, and a
   handwritten epigraph. */

const TIERS = [
  {
    variant: "purple" as const,
    badgeBg: "#9c33ff",
    badgeIcon: "/assets/programs/icon-purple-badge.svg",
    badgeLabel: "GRADUATION",
    badgeColor: "#9c33ff",
    panelBg: "#ecd7ff",
    checkIcon: "/assets/programs/icon-checkmark-purple.svg",
    title: "Build a strong foundation. Graduate with confidence.",
    desc: "A 6-semester program for students aged 4+, taking them from beginner to advanced competitive chess through a structured, engaging curriculum.",
    checklist: [
      "Very strong chess fundamentals",
      "Structured semester learning",
      "Tournament-ready skills",
      "AI-powered progress tracking",
      "Official Graduation Certificate",
      "FIDE rating",
    ],
    stages: [
      { label: "Stage: Foundation", range: "Semester 1-2", rating: "500-1000" },
      { label: "Stage: Development", range: "Semester 3-4", rating: "1000-1600" },
      { label: "Stage: Mastery", range: "Semester 5-6", rating: "1600-2100" },
    ],
  },
  {
    variant: "pink" as const,
    badgeBg: "#ec1380",
    badgeIcon: "/assets/programs/icon-pink-badge.svg",
    badgeLabel: "POST GRADUATION",
    badgeColor: "#ec1380",
    panelBg: "#fcdaeb",
    checkIcon: "/assets/programs/icon-checkmark-pink.svg",
    title: "For players ready to compete at the highest level.",
    desc: "A 4-semester high-performance program for ambitious players preparing for National Championships, International Events, and FIDE titles.",
    checklist: [
      "Pathway to CM · FM · IM · GM",
      "Championship-level strategy",
      "International tournament readiness",
      "Elite tournament preparation",
      "Deep game analysis",
      "High-performance coaching",
      "Official Post Graduation Certificate",
    ],
    stages: [
      { label: "Stage: Advanced", range: "Semester 1-2", rating: "2100-2400" },
      { label: "Stage: Elite", range: "Semester 3-4", rating: "2400+" },
    ],
    reversed: true,
  },
];

/* Figma "Frame 2147235766" decoration — sharp #BF7AFF / #F584BD star + blob
   shapes clipped by the panel's rounded corners (nodes 1327:1614 / 1327:1616
   for purple, 816:7178 / 816:7172 / 816:7162 for pink). */
function PanelDecoration({ variant }: { variant: "purple" | "pink" }) {
  if (variant === "purple") {
    return (
      <>
        <div
          className="pointer-events-none absolute flex items-center justify-center"
          style={{ left: -163, top: -178, width: 331, height: 331 }}
        >
          <img
            src="/assets/programs/blob-purple-1.svg"
            alt=""
            className="rotate-[-135deg]"
            style={{ width: 232, height: 236 }}
          />
        </div>
        <div
          className="pointer-events-none absolute flex items-center justify-center"
          style={{ left: 200, top: 121, width: 561, height: 561 }}
        >
          <img
            src="/assets/programs/blob-purple-2.svg"
            alt=""
            className="rotate-[-135deg]"
            style={{ width: 394, height: 400 }}
          />
        </div>
      </>
    );
  }

  return (
    <>
      <div
        className="pointer-events-none absolute flex items-center justify-center"
        style={{ left: -132, top: -155, width: 331, height: 331 }}
      >
        <img
          src="/assets/programs/blob-pink-1.svg"
          alt=""
          className="rotate-[-135deg]"
          style={{ width: 232, height: 236 }}
        />
      </div>
      <img
        src="/assets/programs/blob-pink-2.svg"
        alt=""
        className="pointer-events-none absolute"
        style={{ left: 362, top: 67, width: 286, height: 277 }}
      />
      <div
        className="pointer-events-none absolute flex items-center justify-center"
        style={{ right: 302, top: 258, width: 406, height: 389 }}
      >
        <img
          src="/assets/programs/blob-pink-3.svg"
          alt=""
          className="rotate-[-110.65deg]"
          style={{ width: 294, height: 323 }}
        />
      </div>
    </>
  );
}

export default function Programs() {
  return (
    <section id="program" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] px-6">
        <div className="p-4">
          <div className="pb-16 pt-16">
            {/* header */}
            <Reveal className="mx-auto flex w-[540px] max-w-full flex-col items-center gap-5 px-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-[120px] border border-[#e5e5e5] bg-white py-1.5 pl-1.5 pr-4 drop-shadow-[0px_48px_6.5px_rgba(0,0,0,0),0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
                <img src="/assets/programs/graduation-cap.png" alt="" className="size-6 object-contain" />
                <span className="text-[15px] leading-5 text-[#00063d]">Programs</span>
              </span>

              <div className="flex flex-col items-center gap-4">
                <h2 className="flex flex-col text-[48px] leading-[1.1]">
                  <span className="font-medium tracking-[-1.44px] text-[#00063d]">
                    From first move to
                  </span>
                  <span
                    className="bg-[linear-gradient(100.28deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic tracking-[-0.96px] text-transparent"
                    style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                  >
                    Grandmaster.
                  </span>
                </h2>
                <p className="text-[18px] leading-7 tracking-[-0.18px] text-[#4d5177]">
                  Two structured programs. One complete chess journey — designed for every stage of
                  your development.
                </p>
              </div>
            </Reveal>

            {/* program cards */}
            <div className="mx-auto mt-14 flex w-[1120px] max-w-full flex-col gap-8">
              {TIERS.map((tier) => (
                <Reveal
                  key={tier.badgeLabel}
                  className={`flex w-full overflow-hidden rounded-[16px] border border-[#e5e6ec] bg-white max-lg:flex-col ${
                    tier.reversed ? "lg:flex-row-reverse" : "lg:flex-row"
                  }`}
                >
                  <div className="flex flex-1 flex-col gap-6 p-10 text-left">
                    <div className="flex flex-col items-start gap-5">
                      <span className="inline-flex items-center gap-2 rounded-[120px] border border-[#e5e5e5] bg-white py-1.5 pl-1.5 pr-3 drop-shadow-[0px_48px_6.5px_rgba(0,0,0,0),0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
                        <span
                          className="flex size-7 items-center justify-center overflow-hidden rounded-[150px] border-[0.7px] border-[#00063d] shadow-[0px_1.4px_0px_0px_#00063d]"
                          style={{ backgroundColor: tier.badgeBg }}
                        >
                          <img src={tier.badgeIcon} alt="" className="size-[17.5px]" />
                        </span>
                        <span
                          className="text-[12px] font-semibold leading-[1.1] tracking-[-0.36px]"
                          style={{ color: tier.badgeColor }}
                        >
                          {tier.badgeLabel}
                        </span>
                      </span>
                      <div className="flex flex-col gap-3">
                        <p className="max-w-[320px] text-[24px] font-medium leading-[1.3] tracking-[-0.24px] text-[#00063d]">
                          {tier.title}
                        </p>
                        <p className="text-[16px] leading-6 tracking-[-0.16px] text-[#4d5177]">
                          {tier.desc}
                        </p>
                      </div>
                    </div>
                    <ul className="flex flex-col gap-2 pt-5">
                      {tier.checklist.map((item) => (
                        <li key={item} className="flex items-center gap-3">
                          <img src={tier.checkIcon} alt="" className="size-6 shrink-0" />
                          <span className="text-[16px] leading-6 tracking-[-0.16px] text-[#00063d]">
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex shrink-0 items-stretch p-2 lg:w-[560px]">
                    <div
                      className="relative flex w-full flex-1 flex-col items-center justify-center gap-[27px] overflow-hidden rounded-[8px] px-8 py-10"
                      style={{ backgroundColor: tier.panelBg }}
                    >
                      <PanelDecoration variant={tier.variant} />
                      {tier.stages.map((s) => (
                        <div
                          key={s.label}
                          className="relative z-10 flex w-[438px] max-w-full items-start gap-5 rounded-[12px] bg-white p-5 shadow-[0px_14px_7px_rgba(0,0,0,0.02),0px_3px_4px_rgba(0,0,0,0.02)]"
                        >
                          <div className="flex flex-1 flex-col gap-1">
                            <p className="text-[16px] font-medium leading-[1.2] tracking-[-0.32px] text-[#00063d]">
                              {s.label}
                            </p>
                            <p className="text-[14px] leading-5 tracking-[-0.14px] text-[#4d5177]">
                              {s.range}
                            </p>
                          </div>
                          <span className="flex shrink-0 items-center gap-1 rounded-[8px] bg-[#ffd91f]/20 px-2 py-1.5">
                            <img src="/assets/programs/icon-star.svg" alt="" className="size-5" />
                            <span className="text-[13px] font-semibold leading-4 text-[#00063d]">
                              {s.rating}
                            </span>
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.1}>
              <p className="mx-auto mt-14 max-w-[1120px] text-center font-hand text-[16px] leading-[1.2] text-[#00063d]">
                &ldquo;Every semester is a milestone. Every milestone brings you closer to the player
                you aspire to be.&rdquo;
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
