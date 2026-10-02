import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";
import { CHESSBOARD_FIGMA_LIGHT } from "@/lib/patterns";

/* Figma "What Does Your Child Receive?".

   Heading box on the plain ground, then the two cards on a chessboard band,
   24px in from the rails, with running rank numbers down both page gutters
   (descending on the left, ascending on the right, one per 80px square).
   Cards: solid #6185ff / #8c6ee4 with the outlined grain blob / starburst
   bleeding off the top-right corner (the design's own art), a white pill, a 20px
   title, and white rows with the matching check badge. */

const DURING_JOURNEY = [
  "Semester Digital Books",
  "Student ID Card",
  "Advanced AI Platform",
  "Dedicated Coach",
  "Mid-Semester Certificates",
  "Weekly Tournaments",
  "Multi-Level Homework",
  "Monthly Parent–Teacher Meeting",
  "Monthly Masterclass",
  "Strong Chess Community",
  "And Much More...",
];

const AFTER_GRADUATION = [
  "Graduation Cap & Certificate",
  "Graduation Ceremony",
  "ChessCurve Passport",
  "FIDE Rating",
  "Tournament Experience",
  "Promotion Opportunities",
  "Free Masterclasses",
  "Mentorship for Lifetime",
  "Access to CC Content Lifetime",
  "Free Entry for 4 National/International Tournaments",
];

const CARDS = [
  {
    bg: "#6185ff",
    pillBadge: "/assets/program/receive-pill-blue.png",
    pillColor: "#1425e1",
    pill: "DURING THE JOURNEY",
    title: "AI-Powered Learning",
    desc: "Live doubt solving, AI progress reports, and Cheeku AI guiding every step.",
    items: DURING_JOURNEY,
    check: "/assets/pricing/check-blue.svg",
    art: { src: "/assets/program/receive-art-blue.png", w: 163, m: "/assets/program/m-receive-art-blue.png", mw: 130 },
  },
  {
    bg: "#8c6ee4",
    pillBadge: "/assets/program/receive-pill-purple.png",
    pillColor: "#7c3aed",
    pill: "AFTER GRADUATION",
    title: "Once Your Child Graduates",
    desc: "Recognition, competition, and a place in the ChessCurve alumni network.",
    items: AFTER_GRADUATION,
    check: "/assets/pricing/check-purple.svg",
    art: { src: "/assets/program/receive-art-purple.png", w: 175, m: "/assets/program/m-receive-art-purple.png", mw: 109 },
  },
];

/** The same running ranks, continued upward through the heading band: rows
    sit on the band's bottom edge, so they line up with the board below. */
function HeaderRanks({ side }: { side: "left" | "right" }) {
  // bottom-up: 6, 7, 8, 1… on the left; 3, 2, 1, 8… on the right
  const seq = Array.from({ length: 8 }, (_, i) => (side === "left" ? ((5 + i) % 8) + 1 : ((2 - i + 80) % 8) + 1));
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 hidden flex-col-reverse overflow-hidden text-[15px] font-medium text-[#d3d3d3] lg:flex ${
        side === "left" ? "-left-[18px]" : "-right-[18px]"
      }`}
    >
      {seq.map((n, i) => (
        <span key={i} className="flex h-20 shrink-0 items-center">
          {n}
        </span>
      ))}
    </div>
  );
}

function GutterRanks({ side }: { side: "left" | "right" }) {
  // the band's first square carries 5 on the left and 4 on the right
  const seq = Array.from({ length: 14 }, (_, i) =>
    side === "left" ? ((5 - i - 1 + 80) % 8) + 1 : ((4 + i - 1) % 8) + 1,
  );
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute top-0 hidden h-full overflow-hidden text-[15px] font-medium text-[#d3d3d3] lg:block ${
        side === "left" ? "-left-[18px]" : "-right-[18px]"
      }`}
    >
      {seq.map((n, i) => (
        <span key={i} className="flex h-20 items-center">
          {n}
        </span>
      ))}
    </div>
  );
}

export default function ChildReceives() {
  return (
    <>
      {/* heading band */}
      <section className="relative bg-[#fcfcfc]">
        <PageGrid chessboard={false} bottomRule mobileGutter />
        <Container className="relative" mobileGutter>
          <HeaderRanks side="left" />
          <HeaderRanks side="right" />
          <Reveal className="pb-12 pt-[46px] lg:pb-[60px] lg:pt-20">
            <SectionHeading
                descriptionClassName="tracking-[-0.01em]"
                eyebrowClassName="max-lg:text-[14px] max-lg:leading-[18px]"
              tone="blue"
              eyebrow="What Does Your Child Receive?"
              title={
                <>
                  It is Much More than a
                  <SerifAccent className="pb-[0.14em] -mb-[0.14em]">Weekly Chess Class.</SerifAccent>
                </>
              }
              description="The value starts on day one and continues long after the final semester examination."
            />
          </Reveal>
        </Container>
      </section>

      {/* cards on the chessboard band */}
      <section className="relative bg-[#fcfcfc]">
        <PageGrid bottomRule mobileGutter compactMobile pattern={CHESSBOARD_FIGMA_LIGHT} patternPosition="left top" />
        {/* the chessboard paints over PageGrid's own bottom rule inside the column — redraw it on top */}
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px bg-[#e6e6e6]" />
        <Container className="relative" mobileGutter>
          <GutterRanks side="left" />
          <GutterRanks side="right" />
          <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-2 lg:gap-[26px] lg:px-6 lg:py-6">
            {CARDS.map((c, idx) => (
              <Reveal key={c.pill} delay={idx * 0.1}>
                <div
                  className="relative h-full overflow-hidden rounded-[16px] px-[9px] pb-[9px] pt-[25px] text-white lg:p-6"
                  style={{ backgroundColor: c.bg }}
                >
                {/* the design's own corner art, cut from the frame at the card's top-right */}
                <img decoding="async"
                  src={c.art.src}
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute right-0 top-0 hidden lg:block"
                  style={{ width: c.art.w }}
                />
                {/* phones: the mobile frame's own corner art (smaller, repositioned) */}
                <img decoding="async"
                  src={c.art.m}
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute right-0 top-0 lg:hidden"
                  style={{ width: c.art.mw }}
                />

                <div className="relative px-2 lg:px-0">
                  <span className="inline-flex items-center gap-2 rounded-[120px] border border-[#e6e6e6] bg-white py-1 pl-1 pr-3 shadow-[0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
                    {/* the design's own badge (circle, glyph and ink rim) */}
                    <img decoding="async" src={c.pillBadge} alt="" className="size-[30px]" />
                    <span className="text-[12px] font-semibold leading-3" style={{ color: c.pillColor }}>
                      {c.pill}
                    </span>
                  </span>

                  <h3 className="mt-4 text-[20px] font-medium leading-7 tracking-[-0.02em] lg:mt-5">{c.title}</h3>
                  <p className="mt-2 max-w-[330px] text-[15px] leading-6 text-white/85 lg:text-[16px]">{c.desc}</p>
                </div>

                <ul className="relative mt-6 flex flex-col gap-2 lg:mt-10">
                  {c.items.map((item) => (
                    <li
                      key={item}
                      className="flex min-h-[46px] items-center gap-3 rounded-[12px] bg-white py-[13px] pl-[21px] pr-5 text-[14px] leading-5 text-[#0b0b0b] lg:px-5 lg:py-2.5"
                    >
                      <img decoding="async" src={c.check} alt="" className="size-5 shrink-0 lg:size-[18px]" />
                      {item}
                    </li>
                  ))}
                </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
