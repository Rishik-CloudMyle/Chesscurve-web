import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";
import { Accent, Heading } from "./shared";

/* Figma "Learn. Practice. Compete." (desktop 6311:1670, mobile 6311:16984):
   heading, then a grey strip (hairline on top) with six 290px cards — Figma's
   own renders of the 150 × 100 illustration boxes, a title and a line — and
   the pink handwritten footnote. Phones stack the cards full width. */

const CARDS = [
  { icon: "eco-gamezone", title: "Game Zone", desc: "Play, practice, and improve through fun chess games." },
  { icon: "eco-puzzle", title: "Puzzle Practice", desc: "Sharpen your tactics with daily chess challenges." },
  { icon: "eco-league", title: "ChessCurve League", desc: "Compete, climb the ranks, and showcase your skills." },
  { icon: "eco-tournaments", title: "Tournaments & Competitions", desc: "Challenge others and experience the thrill of competition." },
  { icon: "eco-masterclasses", title: "Masterclasses", desc: "Learn advanced strategies from expert coaches." },
  { icon: "eco-achievements", title: "Achievements & Recognition", desc: "Celebrate milestones, progress, and chess achievements." },
];

export default function Ecosystem() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <div className="flex flex-col items-center gap-10 pt-12 lg:gap-14 lg:pt-20">
          <Reveal className="flex w-full justify-center">
            <Heading
              eyebrow="Learn. Practice. Compete."
              tone="blue"
              title={
                <>
                  Chess Education Doesn&apos;t <Accent>End When Class Ends.</Accent>
                </>
              }
              text="Students can continue learning and applying their skills through an integrated ecosystem of:"
            />
          </Reveal>

          <Reveal className="flex w-full flex-wrap content-start items-start justify-center gap-3 border-t border-[#e6e6e6] bg-[#f5f5f5] px-4 py-4 lg:gap-6 lg:px-16">
            {CARDS.map((c) => (
              <div
                key={c.title}
                className="flex w-full flex-col items-center gap-4 overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white px-6 py-4 text-center md:w-[calc(50%-6px)] lg:w-[290px] lg:gap-5 lg:p-6"
              >
                <img decoding="async" src={`/assets/why/${c.icon}.png`} alt="" aria-hidden width={150} height={100} className="block h-[100px] w-[150px] shrink-0" />
                <div className="flex w-full flex-col items-center gap-1">
                  <p className="w-full text-[15px] font-medium leading-6 text-[#0b0b0b] lg:text-[16px]">{c.title}</p>
                  <p className="w-full text-[14px] leading-[18px] text-[#535353] lg:leading-5">{c.desc}</p>
                </div>
              </div>
            ))}
            <p className="w-full pb-4 text-center font-hand text-[16px] font-medium leading-[1.2] text-[#fc38a4] lg:text-[24px]">
              More practice, more confidence, and more opportunities to compete.
            </p>
          </Reveal>
        </div>
      </Container>
      {/* the grey strip paints over the rails and bottom rule — redraw them on top */}
      <PageGrid chessboard={false} bottomRule className="z-10" mobileGutter />
    </section>

  );
}
