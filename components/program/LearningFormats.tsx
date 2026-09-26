import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "Choose Your Learning Format".

   One #f5f5f5 panel inset 16px in the column (64px padding on desktop) holding
   the heading box and three 356px cards. Each card: a tinted top panel inset
   4px (icon tile, 18px title, 14px tagline, corner art), then the checklist,
   a hairline and the pink "BEST FOR -" note. The icon tiles and corner art
   are the design's own artwork. */

const FORMATS = [
  {
    id: "coach",
    title: "1-on-1 Coaching",
    desc: "Personalized attention. Focused development.",
    panelBg: "#c4d1ff",
    check: "/assets/pricing/check-blue.svg",
    checklist: ["Dedicated FIDE-rated coach", "Customised training plan", "Flexible scheduling", "Individual performance tracking"],
    bestFor: "Students seeking highly personalised development.",
  },
  {
    id: "buddy",
    title: "Buddy Classes",
    desc: "Learn together. Compete together. Grow together.",
    panelBg: "#ffcbec",
    check: "/assets/pricing/check-pink.svg",
    checklist: ["Two students of a similar level", "Individual attention from the coach", "Healthy competition", "More affordable than 1-on-1"],
    bestFor: "Students who enjoy learning with a partner.",
  },
  {
    id: "group",
    title: "Group Classes",
    desc: "Interactive learning in a small, focused group.",
    panelBg: "#ffdba5",
    check: "/assets/pricing/check-orange.svg",
    checklist: ["4–6 students", "Very Small Groups", "Structured curriculum", "Puzzles, games & discussions", "Tournaments and activities"],
    bestFor: "Beginners and intermediate players.",
  },
];

export default function LearningFormats() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="bg-[#f5f5f5] px-2 py-12 lg:p-16 lg:pb-20">
            <Reveal className="mb-10 lg:mb-14">
              <SectionHeading
                tone="blue"
                eyebrow="Choose Your Learning Format"
                title={
                  <>
                    Same Curriculum.
                    <SerifAccent className="pb-[0.14em] -mb-[0.14em]">Three Ways to Learn it.</SerifAccent>
                  </>
                }
                description="Every format follows the identical semester structure — only the classroom changes."
              />
            </Reveal>

            <div className="mx-auto grid w-full max-w-[440px] grid-cols-1 gap-6 md:max-w-[1118px] md:grid-cols-3">
              {FORMATS.map((f, idx) => (
                <Reveal key={f.id} delay={idx * 0.1}>
                  <div className="flex h-full flex-col overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white">
                    <div className="p-1">
                      <div
                        className="relative flex flex-col items-start overflow-hidden rounded-[12px] px-4 pb-5 pt-4 lg:min-h-[204px] lg:px-5 lg:pb-6 lg:pt-5"
                        style={{ backgroundColor: f.panelBg }}
                      >
                        <img
                          src={`/assets/program/format-art-${f.id}.png`}
                          alt=""
                          aria-hidden
                          className="pointer-events-none absolute right-0 top-0 w-[104px] lg:w-[130px]"
                        />
                        <img
                          src={`/assets/program/format-icon-${f.id}.png`}
                          alt=""
                          aria-hidden
                          className="relative -m-1.5 size-[60px] lg:-m-2 lg:size-20"
                        />
                        <h3 className="relative mt-5 text-[16px] font-medium leading-6 tracking-[-0.01em] text-[#0b0b0b] lg:mt-6 lg:text-[18px]">
                          {f.title}
                        </h3>
                        <p className="relative mt-1 max-w-[210px] text-[13px] leading-[18px] text-[#535353] lg:mt-1.5 lg:text-[14px] lg:leading-5">{f.desc}</p>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col px-4 pb-4 pt-4 lg:px-5 lg:pb-5 lg:pt-5">
                      <ul className="flex flex-col gap-3 lg:gap-4">
                        {f.checklist.map((item) => (
                          <li key={item} className="flex items-center gap-2.5 text-[13px] leading-5 text-[#404040] lg:text-[15px]">
                            <img src={f.check} alt="" className="size-4 shrink-0 lg:size-5" />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-auto pt-5 lg:pt-7">
                        <div className="h-px w-full bg-[#ececec]" />
                        <p className="mt-5 text-[11px] font-semibold uppercase lg:mt-6 lg:text-[12px] leading-4 tracking-[0.02em] text-[#ec1380]">
                          Best for -
                        </p>
                        <p className="mt-2 text-[14px] leading-[22px] text-[#0b0b0b] lg:text-[16px] lg:leading-6">{f.bestFor}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
