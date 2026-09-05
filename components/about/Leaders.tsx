import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import ChessBoardBand from "../ChessBoardBand";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "About us" / "Feature section" (node 5675:7454) — despite the layer
   name this is "Meet Leaders": the heading box, then two 1120px profile cards
   over a coordinate-labelled chessboard band, each pairing a copy column with
   a 480px portrait. The second card mirrors the first.

   Previously this section rendered on a full-bleed #0b0b0b background with no
   PageGrid, and its eyebrow read "Programs" — the Figma layer name had leaked
   into the user-facing copy.

   Each portrait is a single composed export rather than the seven layers Figma
   stacks (chessboard, tinted circle, two grain passes, outline vector, photo);
   re-encoded to WebP it is ~67KB instead of ~1.1MB as PNG. */

type Leader = {
  eyebrow: string;
  eyebrowColor: string;
  badgeIcon: string;
  badgeBg: string;
  name: string;
  tags: { label: string; bg: string; color: string }[];
  check: string;
  bullets: React.ReactNode[];
  photo: string;
  photoAlt: string;
  /** Figma's image-container height for this card. */
  portraitHeight: number;
  /** Figma alternates the portrait between the right and left of the card. */
  imageFirst?: boolean;
};

const LEADERS: Leader[] = [
  {
    eyebrow: "Chief Chess Mentor & Brand Ambassador",
    eyebrowColor: "#9c33ff",
    badgeIcon: "/assets/about/icon-badge-mentor.svg",
    badgeBg: "#9c33ff",
    name: "GM Abhijeet Gupta",
    tags: [
      { label: "World Champion", bg: "#f9f4ff", color: "#9c33ff" },
      { label: "Arjuna Awardee", bg: "#fff8ec", color: "#ff6800" },
      { label: "5 times Commonwealth Champion", bg: "#eef2ff", color: "#1b38f5" },
    ],
    check: "/assets/about/icon-check-pink.svg",
    bullets: [
      <>World Junior Champion (2008)</>,
      <>
        Arjuna Award Recipient <span className="font-normal">— India&apos;s 2nd Highest Sporting Honour</span>
      </>,
      <>
        5× Commonwealth Chess Champion <span className="font-normal">— A historic World record</span>
      </>,
      <>Former Indian Champion</>,
      <>
        Olympiad Silver <span className="font-normal">Medallist</span>
      </>,
      <>
        Champion of elite international tournaments <span className="font-normal">across</span> 5 Continents
      </>,
      <span className="font-normal">Multiple National &amp; International Tournament Winner</span>,
    ],
    photo: "/assets/about/leaders-abhijeet.webp",
    photoAlt: "GM Abhijeet Gupta",
    portraitHeight: 568,
  },
  {
    eyebrow: "Chief Curriculum Architect",
    eyebrowColor: "#ec1380",
    badgeIcon: "/assets/about/icon-badge-architect.svg",
    badgeBg: "#ec1380",
    name: "Vishal Sareen",
    tags: [{ label: "FIDE Senior Trainer", bg: "#fff8ec", color: "#ff6800" }],
    check: "/assets/about/icon-check-green.svg",
    bullets: [
      <>FIDE Senior Trainer (FST)</>,
      <>
        20+ years{" "}
        <span className="font-normal">
          of Elite Coaching Has guided India&apos;s National Cadet, Youth, Sub-Junior, Junior and
          Women&apos;s teams, along with international teams at World and Asian Championships.
        </span>
      </>,
      <>FIDE Trainers&apos; Commission Councillor</>,
      <span className="font-normal">Chief Curriculum Architect — ChessCurve</span>,
      <>
        Mentor Behind Champions <span className="font-normal">has coached players including</span> GM
        Abhijeet Gupta, GM Parimarjan Negi, GM Sahaj Grover <span className="font-normal">and</span>{" "}
        WGM/IM Tania Sachdev.
      </>,
    ],
    photo: "/assets/about/leaders-vishal.webp",
    photoAlt: "Vishal Sareen",
    portraitHeight: 592,
    imageFirst: true,
  },
];

function Portrait({ src, alt, height, className = "" }: { src: string; alt: string; height: number; className?: string }) {
  return (
    <div
      className={`w-full shrink-0 overflow-hidden bg-white lg:w-[480px] ${className}`}
      style={{ ["--portrait-h" as string]: `${height}px` }}
    >
      {/* explicit width/height so a late-loading portrait can't shift layout
         past an already-fired ScrollTrigger and strand a Reveal at opacity 0 */}
      <img
        src={src}
        alt={alt}
        width={480}
        height={height}
        className="aspect-[340/323] h-auto w-full object-cover object-top lg:aspect-auto lg:h-[var(--portrait-h)]"
      />
    </div>
  );
}

function LeaderCard({ leader }: { leader: Leader }) {
  const copy = (
    <div className="flex w-full min-w-0 flex-col gap-6 p-5 sm:p-8 lg:p-10">
      <div className="flex w-full flex-col gap-5">
        <span className="inline-flex w-fit items-center gap-2 rounded-[120px] border border-[#e6e6e6] bg-white py-1.5 pl-1.5 pr-3 shadow-[0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
          <span
            className="relative size-7 shrink-0 overflow-hidden rounded-[150px] border border-[#0b0b0b] shadow-[0px_1.4px_0px_0px_#0b0b0b]"
            style={{ backgroundColor: leader.badgeBg }}
          >
            {/* centred on the glyph, not the shadow-padded SVG box */}
            <img
              src={leader.badgeIcon}
              alt=""
              className="absolute left-1/2 top-1/2 max-w-none"
              style={{ transform: "translate(calc(-50% + 1.46px), calc(-50% + 3.06px))" }}
            />
          </span>
          <span
            className="text-body-2xsmall-cap font-semibold uppercase"
            style={{ color: leader.eyebrowColor }}
          >
            {leader.eyebrow}
          </span>
        </span>

        <div className="flex w-full flex-col gap-4">
          <p className="text-[28px] font-medium leading-[34px] tracking-[-0.03em] text-[#0b0b0b] lg:text-heading-medium lg:leading-[44px]">{leader.name}</p>
          <div className="flex flex-wrap items-center gap-2">
            {leader.tags.map((t) => (
              <span
                key={t.label}
                className="inline-flex items-center justify-center rounded-[10px] px-3 py-1.5 text-body-xsmall font-medium"
                style={{ backgroundColor: t.bg, color: t.color }}
              >
                {t.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      <img src="/assets/about/separator-rule.svg" alt="" aria-hidden className="h-4 w-full max-w-[160px]" />

      <div className="flex w-full flex-col gap-5">
        <p className="text-body-2xsmall-cap uppercase text-[#535353]">Why he is different:</p>
        <ul className="flex flex-col gap-3">
          {leader.bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-3">
              <img src={leader.check} alt="" aria-hidden className="size-6 shrink-0" />
              <span className="min-w-0 flex-1 text-body-base font-semibold text-[#0b0b0b]">{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );

  /* Mobile stacks the portrait FIRST and the copy under it for BOTH leaders
     (Figma 5675:14340 — every card's `Flex` is image container at y=1, then
     Content). From lg they sit side by side, and the second leader mirrors so
     his portrait is on the left.

     The order is set on the two columns directly. An earlier version wrapped
     the portrait in an extra `lg:shrink-0` div with no width of its own, so
     the `w-full` inside had nothing to resolve against and the column
     collapsed — which dropped that card back to a stacked layout on desktop. */
  return (
    <div className="mx-auto flex w-full max-w-[1120px] flex-col overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white lg:flex-row lg:items-start">
      <div
        className={`order-2 flex min-w-0 flex-1 flex-col ${
          leader.imageFirst ? "lg:order-2" : "lg:order-1"
        }`}
      >
        {copy}
      </div>
      <Portrait
        src={leader.photo}
        alt={leader.photoAlt}
        height={leader.portraitHeight}
        className={`order-1 ${leader.imageFirst ? "lg:order-1" : "lg:order-2"}`}
      />
    </div>
  );
}

export default function Leaders() {
  return (
    <section id="coaches" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="flex w-full flex-col items-center gap-10 pt-12 lg:gap-14 lg:pt-20">
          <Reveal className="w-full">
            <SectionHeading
              tone="blue"
              eyebrow="Meet Leaders"
              title={
                <>
                  The Leaders Behind
                  <SerifAccent>ChessCurve.</SerifAccent>
                </>
              }
              description="A faculty of titled trainers — FIDE-rated, tournament-tested, and hand-selected for their teaching craft."
            />
          </Reveal>

          {/* the cards sit on a coordinate-labelled board, as Figma draws it */}
          <div className="relative w-full px-0 py-12 lg:px-6">
            <ChessBoardBand />
            <div className="relative flex flex-col items-center gap-6">
              {LEADERS.map((l) => (
                <Reveal key={l.name} className="w-full">
                  <LeaderCard leader={l} />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
