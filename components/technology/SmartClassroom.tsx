import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "Smart Learning": heading box, the purple flow banner (ink outline,
   hard 5px drop), then four tinted cards with the design's corner art. */

const FLOW = ["Live Class", "Chessboard", "Coach", "Cheeku", "Student Activity"];

const CARDS = [
  { label: "Interactive Chess Environment", body: "A focused digital space designed around active chess learning.", bg: "#fff7db", border: "#fdebb0", color: "#f59e0b", art: 1, artW: 85 },
  { label: "Voice-Enabled Learning", body: "Learn through interactive voice experiences.", bg: "#e5e0fa", border: "#d6cff5", color: "#7c4ddb", art: 2, artW: 109 },
  { label: "Integrated Learning Tools", body: "Keep lessons, practice, feedback, and learning activities connected.", bg: "#e6faef", border: "#cdf1dc", color: "#0f8a4f", art: 3, artW: 63 },
  { label: "One Connected Ecosystem", body: "Coach, student, and parent experiences work together.", bg: "#ffeff9", border: "#fbd9ee", color: "#ec1380", art: 4, artW: 92 },
];

export default function SmartClassroom() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <div className="px-2 pb-6 pt-[46px] lg:px-4 lg:pb-[78px] lg:pt-20">
          <Reveal>
            <SectionHeading
              tone="blue"
              eyebrow="Smart Learning"
              titleClassName="text-[30px] leading-[36px] tracking-[-0.03em] lg:text-heading-large lg:leading-[54px]"
              title={
                <>
                  A Smarter Classroom for
                  <SerifAccent className="pb-[0.14em] -mb-[0.14em]">Better Learning.</SerifAccent>
                </>
              }
              description="Learn, practice, interact, and improve without leaving the classroom."
            />
          </Reveal>

          <Reveal className="mx-auto mt-10 w-full max-w-[1032px] lg:mt-[58px]">
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-[20px] border-[3px] border-[#0b0b0b] bg-[#9933ff] px-3 py-2.5 text-white shadow-[0_5px_0_#0b0b0b] lg:gap-x-5 lg:rounded-[24px] lg:py-[14px]">
              {FLOW.map((f, i) => (
                <span key={f} className="contents">
                  {/* phones: the design breaks the flow after "Coach" */}
                  {i === 3 && <span aria-hidden className="basis-full sm:hidden" />}
                <span className="flex items-center gap-2 lg:gap-5">
                  {i > 0 && <span className="text-[16px] lg:text-[24px]">→</span>}
                  <span
                    className="text-[15px] italic leading-6 lg:text-[26px] lg:leading-9"
                    style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                  >
                    {f}
                  </span>
                </span>
                </span>
              ))}
            </div>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-[23px]">
            {CARDS.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.08}>
                <div
                  className="relative h-full min-h-[190px] overflow-hidden rounded-[16px] border px-4 pb-6 pt-14 transition-shadow hover:shadow-[0_16px_32px_-12px_rgba(0,0,0,0.12)] lg:min-h-[212px] lg:px-6 lg:pt-8"
                  style={{ backgroundColor: c.bg, borderColor: c.border }}
                >
                  <img
                    src={`/assets/technology/smart-art-${c.art}.png`}
                    alt=""
                    aria-hidden
                    className="pointer-events-none absolute right-0 top-0"
                    style={{ width: c.artW }}
                  />
                  <p className="relative max-w-[165px] text-[16px] font-medium uppercase leading-6 max-lg:max-w-[260px]" style={{ color: c.color }}>
                    {c.label}
                  </p>
                  <p className="relative mt-4 text-[18px] leading-7 text-[#0b0b0b] lg:text-[20px]">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
