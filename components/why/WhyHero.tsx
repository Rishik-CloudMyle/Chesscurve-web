import Reveal from "@/lib/Reveal";
import LeadCTA from "../LeadCTA";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import { Container } from "../ui";
import { CHESSBOARD_FIGMA_LIGHT } from "@/lib/patterns";
import { Accent, BTN_ORANGE, BTN_WHITE, SHEEN_ORANGE, SHEEN_WHITE } from "./shared";

/* Figma "Hero Section" (desktop 6311:1327, mobile 6311:16641): heading box,
   CTAs, then the video placeholder on the chessboard band — a 600px (phone
   180px) photo card with the orange play button, and the Shantell quote
   (overlaid dark glass on desktop, a white card below it on phones). */

const QUOTE =
  "“We turn chess into a structured learning journey, where every student doesn’t just learn the game. They build skills, track progress, compete with confidence, and grow with purpose.”";

function PlayButton() {
  return (
    <span
      aria-hidden
      className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center rounded-[120px] border border-white/[0.12] p-5 shadow-[0px_43px_17px_0px_rgba(0,0,0,0.01),0px_24px_14px_0px_rgba(0,0,0,0.05),0px_11px_11px_0px_rgba(0,0,0,0.09),0px_3px_6px_0px_rgba(0,0,0,0.1)]"
      style={{ backgroundImage: SHEEN_ORANGE }}
    >
      <img src="/assets/why/play.svg" alt="" className="size-6" />
    </span>
  );
}

export default function WhyHero() {
  return (
    <section id="top" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <div className="flex flex-col items-center gap-12 pb-4 pt-12 lg:gap-16 lg:pb-0 lg:pt-20">
          <Reveal className="flex w-full max-w-[768px] flex-col items-center gap-5 px-2 text-center lg:px-4">
            <SectionEyebrow tone="purple" className="!px-[11px] !py-[5px] max-lg:!py-1">
              Why ChessCurve
            </SectionEyebrow>
            <div className="flex w-full max-w-[624px] flex-col items-center gap-2 lg:gap-4">
              <h1 className="w-full text-[38px] font-medium leading-[46px] tracking-[-0.03em] text-[#0b0b0b] lg:text-[64px] lg:leading-[70px]">
                More Than Chess.
                <Accent block>A Learning Ecosystem.</Accent>
              </h1>
              <p className="w-full max-w-[500px] text-[16px] leading-6 tracking-[-0.01em] text-[#404040] lg:text-[18px] lg:leading-7">
                Everything your child needs to learn, grow, compete, and progress—all in one place.
              </p>
            </div>
            <div className="flex w-full flex-col items-stretch gap-3 pt-3 lg:w-auto lg:flex-row lg:items-center">
              <LeadCTA plan="why-hero" className={BTN_ORANGE} style={{ backgroundImage: SHEEN_ORANGE }}>
                Start Your 2 Free Sessions
              </LeadCTA>
              <a href="#structured" className={BTN_WHITE} style={{ backgroundImage: SHEEN_WHITE }}>
                See the Difference
              </a>
            </div>
          </Reveal>

          {/* video band */}
          <div className="relative flex w-full flex-col items-center gap-3 px-4 py-4 lg:gap-6 lg:px-6 lg:py-6">
            <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[348px] lg:h-[648px]">
              <div
                className="absolute inset-x-px bottom-[43px] top-0 lg:inset-x-0 lg:bottom-px lg:top-6"
                style={{ backgroundImage: CHESSBOARD_FIGMA_LIGHT, backgroundSize: "160px 160px", backgroundPosition: "left top" }}
              />
              <span className="absolute inset-x-0 top-0 h-px bg-[#e6e6e6]" />
            </div>

            <Reveal className="relative h-[180px] w-full overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white lg:h-[600px]">
              <img
                src="/assets/why/hero-photo2.webp"
                alt="A young student smiling as he plays chess"
                className="absolute left-1/2 top-[-1px] h-full w-[470px] max-w-none -translate-x-1/2 object-cover lg:left-[calc(50%+8px)] lg:w-[1568px]"
              />
              <PlayButton />
            </Reveal>

            {/* desktop: dark glass quote over the photo */}
            <p className="absolute bottom-10 left-[calc(50%+0.5px)] hidden w-[605px] -translate-x-1/2 rounded-[16px] border border-[rgba(26,26,26,0.6)] bg-[rgba(26,26,26,0.7)] px-6 py-4 text-center font-hand text-[16px] font-medium leading-5 text-white backdrop-blur-[14px] lg:block">
              {QUOTE}
            </p>
            {/* phone: white card below the photo */}
            <p className="relative w-full rounded-[16px] border border-[#e6e6e6] bg-white px-4 py-4 text-center font-hand text-[15px] font-medium leading-[18px] text-[#0b0b0b] shadow-[0px_14px_7px_rgba(0,0,0,0.02),0px_4px_4px_rgba(0,0,0,0.02)] lg:hidden">
              {QUOTE}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
