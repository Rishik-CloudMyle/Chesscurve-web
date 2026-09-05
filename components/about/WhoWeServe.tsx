import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "About us" / "Pricing section" (node 5197:5584) — despite the layer
   name, this is "Who we serve": copy on the left, a vertical hairline, then
   four audience cards on the right (each a 70%-white wash over a solid
   colour, with its own real Figma blob shape bleeding off the corner). */

const GRAIN =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E";

function Grain({ mask }: { mask: string }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 mix-blend-overlay opacity-60"
      style={{
        backgroundImage: `url("${GRAIN}")`,
        backgroundSize: "120px 120px",
        WebkitMaskImage: `url("${mask}")`,
        maskImage: `url("${mask}")`,
        WebkitMaskSize: "100% 100%",
        maskSize: "100% 100%",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
      }}
    />
  );
}

const AUDIENCES = [
  {
    eyebrow: "PARENTS",
    color: "#fb9d05",
    bg: "#fff6da",
    body: "For families looking for structured learning, transparency, and measurable progress.",
    blob: "/assets/about/serve-parents.svg",
    mask: "/assets/about/serve-parents-mask.svg",
    blobStyle: { right: "-8%", top: "-38%", width: "45%", transform: "rotate(80.84deg)" },
  },
  {
    eyebrow: "BEGINNERS",
    color: "#7a4fd8",
    bg: "#e5e0fb",
    body: "A clear and engaging path that guides every child from their very first move.",
    blob: "/assets/about/serve-beginners.svg",
    mask: "/assets/about/serve-beginners-mask.svg",
    blobStyle: { right: "-2%", top: "-58%", width: "50%", transform: "rotate(-146.65deg)" },
  },
  {
    eyebrow: "INTERMEDIATE PLAYERS",
    color: "#118a5b",
    bg: "#e6faef",
    body: "Structured development and focused preparation for competitive chess.",
    blob: "/assets/about/serve-intermediate.svg",
    mask: "/assets/about/serve-intermediate-mask.svg",
    blobStyle: { right: "2%", top: "-42%", width: "38%", transform: "rotate(-117.89deg)" },
  },
  {
    eyebrow: "ADVANCED PLAYERS",
    color: "#ec1380",
    bg: "#ffeef9",
    body: "High-performance training for national, international, and FIDE-level competition.",
    blob: "/assets/about/serve-advanced.svg",
    mask: "/assets/about/serve-advanced-mask.svg",
    blobStyle: { right: "-4%", top: "-58%", width: "48%", transform: "rotate(33.49deg)" },
  },
];

export default function WhoWeServe() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-6 py-14 sm:py-[72px]">
        {/* Figma uses `items-start` on this row, not stretch — the grid
           default was stretching the short copy column to match the tall
           card column's height, leaving a big dead gap under the text. */}
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-12 lg:divide-x lg:divide-[#e6e6e6]">
          <Reveal className="flex flex-col gap-4 pt-2 text-left lg:px-9 lg:pt-6">
            <SectionEyebrow tone="purple" className="self-start">
              Who we serve
            </SectionEyebrow>
            <h2 className="text-[26px] font-medium leading-[1.15] text-[#0b0b0b] sm:text-[34px] lg:text-[42px] lg:leading-[48px] lg:tracking-[-1.3px]">
              A journey designed for
              <br />
              <span
                className="bg-[linear-gradient(132deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                every stage of chess.
              </span>
            </h2>
            <p className="max-w-[440px] text-[14px] leading-6 tracking-[-0.16px] text-[#535353] sm:text-[16px] sm:leading-[25px]">
              ChessCurve guides your child from their first move to competitive play, building
              confidence along the way.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col gap-5 lg:pl-12">
            {AUDIENCES.map((a) => (
              <div
                key={a.eyebrow}
                className="relative flex items-start gap-6 overflow-hidden rounded-[24px] border-2 border-white p-7"
                style={{ backgroundColor: a.bg }}
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute"
                  style={a.blobStyle}
                >
                  <img src={a.blob} alt="" className="block w-full h-auto" />
                  <Grain mask={a.mask} />
                </div>
                <div className="relative z-10 flex max-w-[290px] flex-col gap-3">
                  <p className="text-[14px] font-semibold leading-5" style={{ color: a.color }}>
                    {a.eyebrow}
                  </p>
                  <p className="text-[16px] font-medium leading-6 tracking-[-0.18px] text-[#0b0b0b] sm:text-[18px]">
                    {a.body}
                  </p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
