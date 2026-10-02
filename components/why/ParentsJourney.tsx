import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";
import { CHESSBOARD_FIGMA_LIGHT } from "@/lib/patterns";
import { Accent, Heading } from "./shared";

/* Figma "Coaches section" / Built Around Parents (desktop 6311:2163, mobile
   6311:17477): heading, then the chessboard grid box (hairline on top, file
   letters above and below, rank numbers in the side gutters on desktop) with
   five cards — 3 + (1 + wide) on desktop, stacked on phones. Each card's image
   is Figma's own render of its Image frame (dashboards, blobs, Cheeku, the
   video-call photos); titles and lines stay live. */

const CARDS = [
  { title: "Dedicated Parent Dashboard", text: "Stay connected with your child’s learning journey." },
  { title: "Performance & Progress Reports", text: "Track progress, performance, and growth with clarity." },
  { title: "Parent–Mentor Support", text: "Connect with mentors to discuss progress and goals." },
  { title: "Attendance & Learning Updates", text: "Stay informed about attendance, classes, and learning." },
  { title: "Transparent Communication", text: "Clear updates and communication at every step.", wide: true },
];

const FILES = ["A", "B", "C", "D", "E", "F", "G", "H"];
const LEFT_RANKS = ["1", "2", "3", "4", "5", "6", "7", "8", "1", "2", "3", "4", "5", "6", "7", "8", "1", "2"];
const RIGHT_RANKS = ["8", "7", "6", "5", "4", "3", "2", "1", "8", "7", "6", "5", "4", "3", "2", "1", "8", "7"];
const LABEL = "text-[11.3px] font-medium leading-[13.6px] text-[#d3d3d3]";

function Card({ i, title, text, wide }: { i: number; title: string; text: string; wide?: boolean }) {
  return (
    <div className={`flex w-full flex-col overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white ${wide ? "md:col-span-2" : ""}`}>
      <div className={`relative h-[200px] w-full overflow-hidden ${wide ? "md:h-[314px]" : "lg:h-[314px]"}`}>
        <img decoding="async"
          src={`/assets/why/parents-${i}.webp`}
          alt=""
          aria-hidden
          className={`absolute left-0 top-0 hidden h-[314px] max-w-none ${wide ? "md:block" : "lg:block"}`}
          style={{ width: wide ? 811 : 392.67 }}
        />
        <img decoding="async"
          src={`/assets/why/parents-${i}-m.webp`}
          alt=""
          aria-hidden
          className={`absolute left-0 top-0 h-[200px] w-[340px] max-w-none ${wide ? "md:hidden" : "lg:hidden"}`}
        />
      </div>
      <div className="flex flex-col gap-1.5 p-4 lg:gap-2 lg:p-6">
        <p className="text-[18px] font-medium leading-7 tracking-[-0.01em] text-[#0b0b0b] lg:text-[20px]">{title}</p>
        <p className="max-w-[340px] text-[15px] leading-6 text-[#535353] lg:text-[16px]">{text}</p>
      </div>
    </div>
  );
}

export default function ParentsJourney() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <div className="flex flex-col items-center gap-10 pt-12 lg:gap-14 lg:pt-20">
          <Reveal className="flex w-full justify-center">
            <Heading
              eyebrow="Built Around Parents"
              tone="blue"
              title={
                <>
                  Because Parents Are <Accent>Part of the Journey.</Accent>
                </>
              }
              text="ChessCurve keeps families connected through:"
            />
          </Reveal>

          {/* grid box */}
          <div className="relative w-full">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-0 top-px lg:bottom-px lg:top-[30px]"
              style={{ backgroundImage: CHESSBOARD_FIGMA_LIGHT, backgroundSize: "160px 160px", backgroundPosition: "left top" }}
            />
            <span aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#e6e6e6] lg:top-[30px]" />

            {/* coordinates (desktop) */}
            <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
              <div className={`absolute inset-x-0 top-2 grid grid-cols-[repeat(16,minmax(0,1fr))] text-center ${LABEL}`}>
                {[...FILES, ...FILES].map((f, k) => (
                  <span key={k}>{f}</span>
                ))}
              </div>
              <div className={`absolute inset-x-0 top-[1002.4px] grid grid-cols-[repeat(16,minmax(0,1fr))] text-center ${LABEL}`}>
                {[...[...FILES].reverse(), ...[...FILES].reverse()].map((f, k) => (
                  <span key={k}>{f}</span>
                ))}
              </div>
              {LEFT_RANKS.map((r, k) => (
                <span key={`l${k}`} className={`absolute -left-[18px] w-4 text-center ${LABEL}`} style={{ top: 43.3 + k * 54.376 }}>
                  {r}
                </span>
              ))}
              {RIGHT_RANKS.map((r, k) => (
                <span key={`r${k}`} className={`absolute -right-[18px] w-4 text-center ${LABEL}`} style={{ top: 43.3 + k * 54.376 }}>
                  {r}
                </span>
              ))}
            </div>

            <Reveal className="relative grid grid-cols-1 gap-5 p-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6 lg:px-6 lg:py-12">
              {CARDS.map((c, i) => (
                <Card key={c.title} i={i + 1} {...c} />
              ))}
            </Reveal>
          </div>
        </div>
      </Container>
      {/* rails + bottom rule redrawn above the section's opaque planes and artwork */}
      <PageGrid chessboard={false} bottomRule className="z-10" mobileGutter />
    </section>
  );
}
