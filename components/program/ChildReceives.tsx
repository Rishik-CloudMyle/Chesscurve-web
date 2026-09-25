import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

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
    pillIconBg: "#1425e1",
    pillColor: "#1425e1",
    pill: "DURING THE JOURNEY",
    pillIcon: (
      <path d="M12 2l1.8 5.6L19.5 9l-5.7 1.5L12 16l-1.8-5.5L4.5 9l5.7-1.4L12 2zm6 11l.9 2.6 2.6.9-2.6.9L18 20l-.9-2.6-2.6-.9 2.6-.9L18 13z" />
    ),
    title: "AI-Powered Learning",
    desc: "Live doubt solving, AI progress reports, and Cheeku AI guiding every step.",
    items: DURING_JOURNEY,
    check: "/assets/pricing/check-blue.svg",
    art: { src: "/assets/program/receive-art-blue.png", w: 163 },
  },
  {
    bg: "#8c6ee4",
    pillIconBg: "#7c3aed",
    pillColor: "#7c3aed",
    pill: "AFTER GRADUATION",
    pillIcon: <path d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3zM5 13.2v4L12 21l7-3.8v-4L12 17l-7-3.8z" />,
    title: "Once Your Child Graduates",
    desc: "Recognition, competition, and a place in the ChessCurve alumni network.",
    items: AFTER_GRADUATION,
    check: "/assets/pricing/check-purple.svg",
    art: { src: "/assets/program/receive-art-purple.png", w: 175 },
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
        <PageGrid chessboard={false} mobileGutter />
        <Container className="relative" mobileGutter>
          <HeaderRanks side="left" />
          <HeaderRanks side="right" />
          {/* column-width hairline (Figma does not run this one into the gutters) */}
          <span aria-hidden className="absolute inset-x-2 bottom-0 h-px bg-[#e6e6e6] lg:inset-x-6" />
          <Reveal className="pb-12 pt-[46px] lg:pb-[60px] lg:pt-20">
            <SectionHeading
              tone="blue"
              eyebrow="What Does Your Child Receive?"
              title={
                <>
                  It is Much More than a
                  <SerifAccent>Weekly Chess Class.</SerifAccent>
                </>
              }
              description="The value starts on day one and continues long after the final semester examination."
            />
          </Reveal>
        </Container>
      </section>

      {/* cards on the chessboard band */}
      <section className="relative bg-[#fcfcfc]">
        <PageGrid bottomRule mobileGutter />
        <Container className="relative" mobileGutter>
          <GutterRanks side="left" />
          <GutterRanks side="right" />
          <div className="grid grid-cols-1 gap-4 px-2 py-2 md:grid-cols-2 lg:gap-[26px] lg:px-6 lg:py-6">
            {CARDS.map((c, idx) => (
              <Reveal key={c.pill} delay={idx * 0.1}>
                <div
                  className="relative h-full overflow-hidden rounded-[16px] px-2 pb-2 pt-6 text-white lg:p-6"
                  style={{ backgroundColor: c.bg }}
                >
                {/* the design's own corner art, cut from the frame at the card's top-right */}
                <img
                  src={c.art.src}
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute right-0 top-0 max-lg:scale-[0.8] max-lg:origin-top-right"
                  style={{ width: c.art.w }}
                />

                <div className="relative px-4 lg:px-0">
                  <span className="inline-flex items-center gap-2 rounded-[120px] border border-[#e6e6e6] bg-white py-1.5 pl-1.5 pr-3">
                    <span
                      className="flex size-7 items-center justify-center rounded-full border border-[#0b0b0b] text-white shadow-[0px_1.4px_0px_0px_#0b0b0b]"
                      style={{ backgroundColor: c.pillIconBg }}
                    >
                      <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                        {c.pillIcon}
                      </svg>
                    </span>
                    <span className="text-[12px] font-semibold leading-3" style={{ color: c.pillColor }}>
                      {c.pill}
                    </span>
                  </span>

                  <h3 className="mt-5 text-[20px] font-medium leading-7 tracking-[-0.02em]">{c.title}</h3>
                  <p className="mt-2 max-w-[330px] text-[15px] leading-6 text-white/85 lg:text-[16px]">{c.desc}</p>
                </div>

                <ul className="relative mt-8 flex flex-col gap-2 lg:mt-10">
                  {c.items.map((item) => (
                    <li
                      key={item}
                      className="flex min-h-[46px] items-center gap-3 rounded-[12px] bg-white px-5 py-2.5 text-[14px] leading-5 text-[#0b0b0b]"
                    >
                      <img src={c.check} alt="" className="size-[18px] shrink-0" />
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
