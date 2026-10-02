import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";
import { HeadingBand } from "./shared";

/* Figma "Built-In Tournament Experience": heading box, then the board band
   with the Tournament Zone screen (design art — it spills 16px past the
   column on the left and right, as drawn), the five feature cards and the
   hand-written line on the chessboard. */

/** design px (of the 1280 column) → container-relative width */
const B = (px: number) => `${(px / 1280) * 100}cqw`;

/** 160px tile: #fafafa squares on white, dark square at the tile origin */
const BOARD =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect width='160' height='160' fill='%23ffffff'/%3E%3Crect width='80' height='80' fill='%23fafafa'/%3E%3Crect x='80' y='80' width='80' height='80' fill='%23fafafa'/%3E%3C/svg%3E\")";

const FEATURES = [
  "World Junior Champion",
  "Arena Battles",
  "Leaderboards & Rankings",
  "Achievements & Rewards",
  "Performance Tracking",
];

export default function TournamentZone() {
  return (
    <>
    <HeadingBand rule={false}>
          <Reveal>
            <SectionHeading
              tone="blue"
              eyebrow="Built-In Tournament Experience"
              title={
                <>
                  Learn. Practice.
                  <SerifAccent className="pb-[0.14em] -mb-[0.14em]">Compete.</SerifAccent>
                </>
              }
              description="Competition is part of the learning journey, not something students have to find elsewhere."
            />
          </Reveal>
    </HeadingBand>

    <section className="relative overflow-x-clip bg-[#fcfcfc]">
      {/* phones: the regular page board; md+: the design's lighter board, drawn below */}
      <PageGrid bottomRule mobileGutter className="md:hidden" />
      <PageGrid chessboard={false} bottomRule mobileGutter className="hidden md:block" />
      <Container className="relative" mobileGutter>
        {/* Desktop band, all in the column's own px (1280 wide) via cqw so the
           artwork, board, rule and ranks stay registered at any width:
           - 25px letter strip (part of the artwork), then a full-width rule
           - 80px board squares, #fafafa / white, running on under the cards
           - ranks 8→1 in the right gutter (the 1→8 set is inside the art) */}
        <div className="@container relative hidden md:block">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0"
            style={{ top: B(25), backgroundImage: BOARD, backgroundSize: "12.5% auto", backgroundPosition: "0 0" }}
          />
          <img decoding="async"
            src="/assets/technology/tournament-band.webp"
            alt="The ChessCurve Tournament Zone: tournament stats, filters, live arenas and recent activity"
            width={1280}
            height={725}
            className="relative block h-auto w-full"
          />
          <span
            aria-hidden
            className="pointer-events-none absolute z-10 h-px bg-[#e6e6e6]"
            style={{ top: B(24), left: "-100vw", right: "-100vw" }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute z-10 flex flex-col text-[#d2d2d2]"
            style={{ top: B(25), right: B(-32), width: B(14), fontSize: B(15) }}
          >
            {[8, 7, 6, 5, 4, 3, 2, 1].map((r) => (
              <span key={r} className="flex items-center justify-center" style={{ height: B(80) }}>
                {r}
              </span>
            ))}
          </div>

          <div className="relative grid grid-cols-5" style={{ gap: B(25), padding: `${B(5)} ${B(25)} 0` }}>
            {FEATURES.map((f, i) => (
              <Reveal key={f} delay={i * 0.06}>
                <div
                  className="flex h-full flex-col items-center justify-center rounded-[12px] border border-[#d9d9d9] bg-white text-center"
                  style={{ height: B(149), gap: B(14) }}
                >
                  <img decoding="async" src={`/assets/technology/tour-icon-${i + 1}.png`} alt="" style={{ width: B(44), height: B(44) }} />
                  <p className="text-[#0b0b0b]" style={{ fontSize: B(18), lineHeight: B(24), maxWidth: B(198) }}>
                    {f}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <p
            className="relative text-center font-hand text-[#ec1380]"
            style={{ fontSize: B(24), lineHeight: B(32), padding: `${B(24)} 0 ${B(22)}` }}
          >
            Every Game Becomes an Opportunity to Learn.
          </p>
        </div>

        {/* phone */}
        <div className="md:hidden">
        <img decoding="async"
          src="/assets/technology/m-tournament.webp"
          alt="The ChessCurve Tournament Zone"
          width={354}
          height={215}
          className="relative mx-auto block h-auto w-full max-w-[354px]"
        />

        <div className="relative grid grid-cols-1 gap-3 px-2 pt-2">
          {FEATURES.map((f, i) => (
            <Reveal key={f} delay={i * 0.06}>
              <div className="flex h-full items-center gap-4 rounded-[12px] border border-[#d9d9d9] bg-white px-4 py-3">
                <img decoding="async" src={`/assets/technology/tour-icon-${i + 1}.png`} alt="" className="size-9 shrink-0" />
                <p className="text-[16px] leading-6 text-[#0b0b0b]">{f}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="relative px-4 pb-6 pt-5 text-center font-hand text-[16px] leading-5 text-[#ec1380]">
          Every Game Becomes an Opportunity to Learn.
        </p>
        </div>
      </Container>
      {/* rails and the bottom rule redrawn above the board and artwork */}
      <PageGrid chessboard={false} className="z-10 hidden md:block" mobileGutter />
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 hidden h-px bg-[#e6e6e6] md:block" />
    </section>
    </>
  );
}
