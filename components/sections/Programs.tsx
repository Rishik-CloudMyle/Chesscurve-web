import Reveal from "@/lib/Reveal";
import { Container, Heading } from "../ui";

const TIERS = [
  {
    variant: "purple" as const,
    badgeBg: "#9c33ff",
    badgeIcon: "/assets/programs/icon-purple-badge.svg",
    badgeLabel: "GRADUATION",
    badgeText: "text-[#9c33ff]",
    panelBg: "bg-purple-soft",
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
    badgeText: "text-[#ec1380]",
    panelBg: "bg-[#fce4f0]",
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
        className="pointer-events-none absolute opacity-50"
        style={{ left: 362, top: 67, width: 286, height: 277 }}
      />
      <div
        className="pointer-events-none absolute flex items-center justify-center"
        style={{ right: 302, top: 258, width: 406, height: 389 }}
      >
        <img
          src="/assets/programs/blob-pink-3.svg"
          alt=""
          className="rotate-[-110.65deg] opacity-50"
          style={{ width: 294, height: 323 }}
        />
      </div>
    </>
  );
}

export default function Programs() {
  return (
    <section id="program" className="bg-white px-6 py-4">
      <Container>
        <div className="flex flex-col items-center gap-14 rounded-2xl bg-paper-muted p-8 md:p-16">
          <Reveal className="flex max-w-[540px] flex-col items-center gap-5 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
              <img src="/assets/programs/graduation-cap.png" alt="" className="h-6 w-6" />
              <span className="text-[15px] text-navy">Programs</span>
            </span>
            <Heading className="!leading-[1.1] !tracking-[-1.44px]">
              From first move to <em>Grandmaster.</em>
            </Heading>
            <p className="text-lg leading-[28px] tracking-[-0.18px] text-ink-soft">
              Two structured programs. One complete chess journey — designed for every stage of
              your development.
            </p>
          </Reveal>

          <div className="flex w-full flex-col gap-8">
            {TIERS.map((tier) => (
              <Reveal
                key={tier.badgeLabel}
                className={`flex w-full flex-col overflow-hidden rounded-2xl border border-[#e5e6ec] bg-white ${
                  tier.reversed ? "lg:flex-row-reverse" : "lg:flex-row"
                }`}
              >
                <div className="flex flex-1 flex-col gap-6 p-8 text-left md:p-10">
                  <div className="flex flex-col items-start gap-5">
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-3 shadow-sm">
                      <span
                        className="flex h-7 w-7 items-center justify-center rounded-full border-[0.7px] border-navy shadow-[0_1.4px_0_0_var(--color-navy)]"
                        style={{ backgroundColor: tier.badgeBg }}
                      >
                        <img src={tier.badgeIcon} alt="" className="h-[17.5px] w-[17.5px]" />
                      </span>
                      <span className={`text-xs font-semibold tracking-[-0.36px] ${tier.badgeText}`}>
                        {tier.badgeLabel}
                      </span>
                    </span>
                    <div className="flex flex-col gap-3">
                      <p className="max-w-[320px] text-2xl font-medium leading-[1.3] tracking-[-0.24px] text-navy">
                        {tier.title}
                      </p>
                      <p className="text-base leading-6 tracking-[-0.16px] text-ink-soft">{tier.desc}</p>
                    </div>
                  </div>
                  <ul className="flex flex-col gap-2 pt-2">
                    {tier.checklist.map((item) => (
                      <li key={item} className="flex items-center gap-3">
                        <img src={tier.checkIcon} alt="" className="h-6 w-6 shrink-0" />
                        <span className="text-base tracking-[-0.16px] text-navy">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex w-full items-stretch p-2 lg:w-[560px] lg:shrink-0">
                  <div
                    className={`relative flex w-full flex-1 flex-col justify-center gap-4 overflow-hidden rounded-lg p-6 ${tier.panelBg}`}
                  >
                    <PanelDecoration variant={tier.variant} />
                    {tier.stages.map((s) => (
                      <div
                        key={s.label}
                        className="relative flex w-full items-start gap-5 rounded-xl bg-white p-5 shadow-[0_14px_7px_rgba(0,0,0,0.02),0_3px_4px_rgba(0,0,0,0.02)]"
                      >
                        <div className="flex flex-1 flex-col gap-1">
                          <p className="text-base font-medium leading-[1.2] tracking-[-0.32px] text-navy">
                            {s.label}
                          </p>
                          <p className="text-sm leading-5 tracking-[-0.14px] text-ink-soft">{s.range}</p>
                        </div>
                        <span className="flex shrink-0 items-center gap-1 rounded-lg bg-[#ffd91f]/20 px-2 py-1.5">
                          <img src="/assets/programs/icon-star.svg" alt="" className="h-5 w-5" />
                          <span className="text-[13px] font-semibold text-navy">{s.rating}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <p className="font-hand text-center text-base leading-[1.2] text-navy">
              &ldquo;Every semester is a milestone. Every milestone brings you closer to the player
              you aspire to be.&rdquo;
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
