import Reveal from "@/lib/Reveal";
import LeadCTA from "../LeadCTA";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";
import { BTN_ORANGE, BTN_WHITE, CoordFrame, SHEEN_ORANGE, SHEEN_WHITE } from "./shared";

/* Game Zone hero: eyebrow, two-line headline, subtext, the Start Playing / Try
   Game Zone Demo CTAs, then the coordinate-framed product screenshot band. */
export default function GameZoneHero() {
  return (
    <section id="top" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} mobileGutter />

      <Container className="relative" mobileGutter>
        <Reveal className="flex w-full flex-col items-center gap-5 px-2 pb-10 pt-12 text-center lg:pb-14 lg:pt-16">
          <SectionEyebrow tone="purple">Game Zone</SectionEyebrow>

          <h1 className="w-full max-w-[760px] text-[40px] font-medium leading-[46px] tracking-[-0.03em] text-[#0b0b0b] lg:text-[64px] lg:leading-[70px]">
            Where Practice Made{" "}
            <SerifAccent block className="pb-[0.14em] -mb-[0.14em]">
              Fun &amp; Smart
            </SerifAccent>
          </h1>

          <p className="w-full max-w-[600px] text-body-base text-[#404040] lg:text-body-medium">
            At ChessCurve, learning doesn&apos;t stop after class. The Game Zone is designed to help
            students practice, compete, and improve daily — in a fun and engaging way.
          </p>

          <div className="flex w-full flex-col items-stretch gap-3 pt-3 sm:w-auto sm:flex-row sm:items-center">
            <LeadCTA plan="gamezone-hero" className={BTN_ORANGE} style={{ backgroundImage: SHEEN_ORANGE }}>
              Start Playing
            </LeadCTA>
            <LeadCTA plan="gamezone-hero-demo" className={BTN_WHITE} style={{ backgroundImage: SHEEN_WHITE }}>
              Try Game Zone Demo
            </LeadCTA>
          </div>
        </Reveal>
      </Container>

      {/* product screenshot on the coordinate board */}
      <CoordFrame>
        <img
          src="/assets/gamezone/hero-window.png"
          alt="The ChessCurve app: My Games with the Choose Your Chess Game picker (Play Bots, Play with Computer, Play a Friend, Play a Coach, Spectator, Import Game)"
          width={2110}
          height={1245}
          className="mx-auto block h-auto w-full rounded-[12px]"
        />
      </CoordFrame>
    </section>
  );
}
