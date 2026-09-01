import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";

/* Figma "Client" section (node 816:7519), 1512 × 448.
   Eyebrow + 48px headline, then a full-width auto-scrolling carousel of
   country cells with alternating transparent / #f5f5f5 backgrounds. */

const SVG = "/assets/countries";
const PNG = "/assets/country-badges/v2";

const COUNTRIES = [
  { name: "India", flag: `${SVG}/india.svg` },
  { name: "United States", flag: `${SVG}/us.svg` },
  { name: "United Kingdom", flag: `${SVG}/uk.svg` },
  { name: "UAE", flag: `${SVG}/uae.svg` },
  { name: "Canada", flag: `${SVG}/canada.svg` },
  { name: "Australia", flag: `${SVG}/australia.svg` },
  { name: "Germany", flag: `${SVG}/germany.svg` },
  { name: "France", flag: `${SVG}/france.svg` },
  { name: "Spain", flag: `${SVG}/spain.svg` },
  { name: "Singapore", flag: `${SVG}/singapore.svg` },
  { name: "Anguilla", flag: `${PNG}/anguilla.png` },
  { name: "Antigua", flag: `${PNG}/antigua.png` },
  { name: "Angola", flag: `${PNG}/angola.png` },
  { name: "Bonaire", flag: `${PNG}/bonaire.png` },
  { name: "Malaysia", flag: `${PNG}/malaysia.png` },
  { name: "Cook Islands", flag: `${PNG}/cook-islands.png` },
  { name: "Curaçao", flag: `${PNG}/curacao.png` },
  { name: "Korea", flag: `${PNG}/korea.png` },
  { name: "Kenya", flag: `${PNG}/kenya.png` },
  { name: "Vatican City", flag: `${PNG}/vatican.png` },
  { name: "Ghana", flag: `${PNG}/ghana.png` },
  { name: "Argentina", flag: `${PNG}/argentina.png` },
  { name: "N. Ireland", flag: `${PNG}/northern-ireland.png` },
  { name: "Guinea", flag: `${PNG}/guinea-bissau.png` },
  { name: "Gabon", flag: `${PNG}/gabon.png` },
  { name: "Wales", flag: `${PNG}/wales.png` },
  { name: "Scotland", flag: `${PNG}/scotland.png` },
];

export default function CountryBadges() {
  const loop = [...COUNTRIES, ...COUNTRIES, ...COUNTRIES];

  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] px-6">
        <div className="py-4">
          <div className="flex flex-col items-center gap-14 py-16">
            {/* content box — Figma "Content Box" 824:7724 */}
            <Reveal className="flex w-full max-w-[540px] flex-col items-center gap-5 px-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-[120px] border border-[#e5e5e5] bg-white py-1.5 pl-1.5 pr-4 drop-shadow-[0px_48px_6.5px_rgba(0,0,0,0),0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
                <img src="/assets/programs/graduation-cap.png" alt="" className="size-6 object-contain" />
                <span className="text-[15px] leading-5 text-[#00063d]">Trusted by</span>
              </span>

              <h2 className="flex flex-col whitespace-nowrap text-[48px] leading-[1.1]">
                <span className="font-medium tracking-[-1.44px] text-[#00063d]">
                  Empowering mind across
                </span>
                <span
                  className="bg-[linear-gradient(100.24deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic tracking-[-0.96px] text-transparent"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  50+ Countries
                </span>
              </h2>
            </Reveal>

            {/* carousel — every country scrolls past (Figma "Slider" 1269:824) */}
            <div
              className="relative w-full overflow-hidden"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0, #000 80px, #000 calc(100% - 80px), transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0, #000 80px, #000 calc(100% - 80px), transparent 100%)",
              }}
            >
              <div className="cc-flags flex w-max">
                {loop.map((c, i) => (
                  <div
                    key={i}
                    className={`flex w-[128px] shrink-0 flex-col items-center justify-center gap-1.5 border-[#e5e5e5] px-4 py-3 ${
                      i % 2 === 0 ? "border-y" : "border bg-[#f5f5f5]"
                    }`}
                  >
                    <img
                      src={c.flag}
                      alt=""
                      className="size-5 shrink-0 rounded-full object-cover"
                    />
                    <p className="whitespace-nowrap text-center text-[14px] leading-5 tracking-[-0.14px] text-[#00063d]">
                      {c.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .cc-flags { animation: cc-flags-scroll 55s linear infinite; }
        @keyframes cc-flags-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
        .cc-flags:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .cc-flags { animation: none; } }
      `}</style>
    </section>
  );
}
