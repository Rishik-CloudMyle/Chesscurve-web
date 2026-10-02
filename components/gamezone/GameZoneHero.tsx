import Reveal from "@/lib/Reveal";
import LeadCTA from "../LeadCTA";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";
import { BTN_ORANGE, BTN_WHITE, SHEEN_ORANGE, SHEEN_WHITE } from "./shared";

/* Figma "Game Zone" hero (desktop 6252:7759, mobile 6255:19539): eyebrow,
   two-line headline, subtext, the Start Playing / Try Game Zone Demo CTAs,
   then the chessboard band with the My Games screenshot.

   The band is the design's own artwork (exported from the frame), like the
   Program hero, so the 1065px window, its clipping and the board squares land
   where Figma puts them. Desktop: 1280 × 688 — a 24px file-letter row, the
   640px board, a 24px letter row. Mobile: the 374 × 213 board strip. */

const BAND_H = 688;
const TOP_ROW = 24;

function Ranks({ side }: { side: "left" | "right" }) {
  const ranks = side === "left" ? [1, 2, 3, 4, 5, 6, 7, 8] : [8, 7, 6, 5, 4, 3, 2, 1];
  return (
    <div
      aria-hidden
      className={`absolute hidden flex-col text-[15px] font-medium text-[#d3d3d3] lg:flex ${
        side === "left" ? "-left-[18px]" : "-right-[18px]"
      }`}
      style={{ top: `${(TOP_ROW / BAND_H) * 100}%`, height: `${(640 / BAND_H) * 100}%` }}
    >
      {ranks.map((r) => (
        <span key={r} className="flex flex-1 items-center">
          {r}
        </span>
      ))}
    </div>
  );
}

export default function GameZoneHero() {
  return (
    <section id="top" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} mobileGutter />

      <Container className="relative" mobileGutter>
        <Reveal className="flex w-full flex-col items-center gap-5 px-2 pb-9 pt-12 text-center lg:pb-10 lg:pt-20">
          <SectionEyebrow tone="purple" className="!px-[11px] !py-[5px] max-lg:!py-1">Game Zone</SectionEyebrow>

          <div className="flex w-full max-w-[624px] flex-col items-center gap-2 lg:gap-4">
            <h1 className="w-full text-[38px] font-medium leading-[46px] tracking-[-0.03em] text-[#0b0b0b] lg:text-[64px] lg:leading-[70px]">
              Where Practice Made
              <SerifAccent className="pb-[0.14em] -mb-[0.14em] max-lg:bg-none max-lg:text-[#0b0b0b]">
                Fun &amp; Smart
              </SerifAccent>
            </h1>

            <p className="w-full max-w-[332px] text-[16px] leading-6 tracking-[-0.01em] text-[#404040] lg:max-w-[500px] lg:text-[18px] lg:leading-7">
              At ChessCurve, learning doesn’t stop after class. The Game Zone is designed to help
              students practice, compete, and improve daily — in a fun and engaging way.
            </p>
          </div>

          <div className="flex w-full max-w-[342px] flex-col items-stretch gap-3 pt-3 lg:w-auto lg:max-w-none lg:flex-row lg:items-center">
            <LeadCTA plan="gamezone-hero" className={BTN_ORANGE} style={{ backgroundImage: SHEEN_ORANGE }}>
              Start Playing
            </LeadCTA>
            <LeadCTA plan="gamezone-hero-demo" className={BTN_WHITE} style={{ backgroundImage: SHEEN_WHITE }}>
              Try Game Zone Demo
            </LeadCTA>
          </div>
        </Reveal>
      </Container>

      {/* desktop band — full-bleed hairlines at the board's top and the section's bottom */}
      <div className="relative hidden lg:block">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 z-10 h-px bg-[#e6e6e6]"
          style={{ top: `${(TOP_ROW / BAND_H) * 100}%` }}
        />
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px bg-[#e6e6e6]" />
        <PageGrid chessboard={false} mobileGutter />
        <Container className="relative" mobileGutter>
          <div className="relative">
            <Ranks side="left" />
            <Ranks side="right" />
            <img decoding="async"
              src="/assets/gamezone/hero-band.webp"
              alt="The ChessCurve app: My Games with the Choose Your Chess Game picker (Play Bots, Play With Computer, Play a Friends, Play a Coach, Spectator, Import Game)"
              width={1280}
              height={BAND_H}
              className="block h-auto w-full"
            />
          </div>
        </Container>
        {/* column rails redrawn above the band artwork, which otherwise hides them */}
        <PageGrid chessboard={false} className="z-10" mobileGutter />
      </div>

      {/* phone / tablet: the mobile frame's own band — board and screenshot only */}
      <div className="relative lg:hidden">
        <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-[#e6e6e6]" />
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px bg-[#e6e6e6]" />
        <PageGrid chessboard={false} mobileGutter />
        <Container className="relative" mobileGutter>
          <img decoding="async"
            src="/assets/gamezone/hero-band-mobile.webp"
            alt="The ChessCurve app: My Games with the Choose Your Chess Game picker"
            width={374}
            height={213}
            className="mx-auto block h-auto w-full max-w-[560px]"
          />
        </Container>
        <PageGrid chessboard={false} className="z-10" mobileGutter />
      </div>
    </section>
  );
}
