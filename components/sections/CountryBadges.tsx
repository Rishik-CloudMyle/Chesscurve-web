import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";

/* Figma "Country Section" (node 5538:9860), 1512 × 406. An 8×5 checkerboard
   grid of country chips (flag + name), with a solid white "Empowering minds
   across 50+ Countries" panel overlaid on top of the middle 4×3 block on
   desktop. Sits directly before the reserve form (node 5538:9993). */

/* Every flag comes from the v2 set — rectangular 27 × 20 PNGs, matching Figma's
   26.667 × 20 flag box. The older /assets/countries/*.svg files are 20 × 20
   *circular* discs; stretched into this box they rendered as curved pills. */
const PNG = "/assets/country-badges/v2";

const FLAG: Record<string, string> = {
  India: `${PNG}/india.png`,
  "United States": `${PNG}/us.png`,
  "United Kingdom": `${PNG}/uk.png`,
  UAE: `${PNG}/uae.png`,
  Canada: `${PNG}/canada.png`,
  Australia: `${PNG}/australia.png`,
  Germany: `${PNG}/germany.png`,
  France: `${PNG}/france.png`,
  Spain: `${PNG}/spain.png`,
  Anguilla: `${PNG}/anguilla.png`,
  Antigua: `${PNG}/antigua.png`,
  Scotland: `${PNG}/scotland.png`,
  // the v2 set has no Singapore, so this one is the Figma export
  Singapore: `${PNG}/singapore.svg`,
  Angola: `${PNG}/angola.png`,
  Bonaire: `${PNG}/bonaire.png`,
  Wales: `${PNG}/wales.png`,
  Malaysia: `${PNG}/malaysia.png`,
  "Cook Islands": `${PNG}/cook-islands.png`,
  "Curaçao": `${PNG}/curacao.png`,
  Korea: `${PNG}/korea.png`,
  Kenya: `${PNG}/kenya.png`,
  "Vatican City": `${PNG}/vatican.png`,
  Ghana: `${PNG}/ghana.png`,
  Argentina: `${PNG}/argentina.png`,
  "Northern Ireland": `${PNG}/northern-ireland.png`,
  "Guinea-Bissau": `${PNG}/guinea-bissau.png`,
  Gabon: `${PNG}/gabon.png`,
};

/* Figma mobile (node 5538:12888) is a different composition from desktop: two
   4×3 flag blocks with the headline band sandwiched between them — 24 chips,
   not the 12 the mobile grid used to slice off the desktop array. */
const MOBILE_GRID = [
  "India", "United States", "United Kingdom", "UAE",
  "Australia", "Canada", "France", "Germany",
  "Antigua", "Anguilla", "Scotland", "Singapore",
  // headline band sits here
  "United Kingdom", "Angola", "Bonaire", "Spain",
  "Korea", "Wales", "Cook Islands", "Malaysia",
  "Curaçao", "Kenya", "Vatican City", "Ghana",
];

// row-major, 8 per row — the exact 8×5 grid from Figma
const GRID = [
  "India", "United States", "United Kingdom", "UAE", "Canada", "Australia", "Germany", "France",
  "Anguilla", "Antigua", "United Kingdom", "UAE", "Canada", "Australia", "United Kingdom", "Scotland",
  "Angola", "Bonaire", "United Kingdom", "UAE", "Canada", "Australia", "Spain", "Wales",
  "Malaysia", "Cook Islands", "United Kingdom", "UAE", "Canada", "Australia", "Curaçao", "Korea",
  "Kenya", "Vatican City", "Ghana", "Argentina", "Northern Ireland", "Australia", "Guinea-Bissau", "Gabon",
];

/* `cols` is the real column count for the breakpoint — the checkerboard used to
   assume 8 everywhere, so the shading came out wrong on the 3/4-column grid. */
function Chip({ name, i, cols }: { name: string; i: number; cols: number }) {
  const row = Math.floor(i / cols);
  const col = i % cols;
  const shaded = (row + col) % 2 === 1;
  return (
    <div
      className={`flex flex-col items-center justify-center gap-1.5 p-2 sm:gap-2 sm:p-4 ${
        shaded ? "bg-[#f5f5f5]" : "bg-white"
      }`}
    >
      <img decoding="async" src={FLAG[name]} alt="" className="h-5 w-[27px] shrink-0 object-contain" />
      {/* 14px doesn't fit "United Kingdom" in a ~97px mobile cell */}
      <p className="text-center text-[11px] leading-4 text-[#0b0b0b] sm:text-[14px] sm:leading-5">{name}</p>
    </div>
  );
}

function Headline() {
  return (
    <h2 className="w-[572px] max-w-full text-[26px] leading-[1.2] tracking-[-0.03em] sm:text-[36px] lg:text-[48px] lg:leading-[54px]">
      <span className="font-medium text-[#0b0b0b]">Empowering minds across</span>{" "}
      <span
        className="bg-[linear-gradient(134deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
        style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
      >
        50+ Countries
      </span>
    </h2>
  );
}

export default function CountryBadges() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <div className="relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] lg:px-6">
        {/* Figma "Country Section" (5538:9860, h=406 desktop / 491 mobile) is
           the flag grid alone — no vertical padding; the spacers on either
           side are the gaps. The old py-16 added 128px. */}
        <div>
          {/* mobile / tablet — two 4×3 flag blocks with the headline banded
             between them, per Figma node 5538:12888. The old version sliced
             12 chips off the desktop array and stacked the headline under
             them, so half the flags were simply absent.
             gap-px over an #e6e6e6 backing paints the 1px hairlines; the chips
             used to each carry a border, which doubled to 2px between cells. */}
          {/* square corners, matching the Figma render (node 5538:9860) —
             the grid meets the page rails at 90° with no radius */}
          <Reveal className="w-full overflow-hidden border border-[#e6e6e6] text-center lg:hidden">
            <div className="grid grid-cols-4 gap-px bg-[#e6e6e6]">
              {MOBILE_GRID.slice(0, 12).map((name, i) => (
                <Chip key={i} name={name} i={i} cols={4} />
              ))}
            </div>
            <div className="border-y border-[#e6e6e6] bg-white px-4 py-10">
              <Headline />
            </div>
            <div className="grid grid-cols-4 gap-px bg-[#e6e6e6]">
              {MOBILE_GRID.slice(12).map((name, i) => (
                <Chip key={i} name={name} i={i + 12} cols={4} />
              ))}
            </div>
          </Reveal>

          {/* desktop: full 8×5 grid with the headline overlaid on the centre */}
          <Reveal className="relative hidden gap-px overflow-hidden border border-[#e6e6e6] bg-[#e6e6e6] lg:grid lg:grid-cols-8">
            {GRID.map((name, i) => (
              <Chip key={i} name={name} i={i} cols={8} />
            ))}
            <div className="absolute left-[25%] top-[20.2%] flex h-[59.6%] w-1/2 flex-col items-center justify-center gap-5 bg-white px-10 py-14 text-center drop-shadow-[0px_105px_14.5px_rgba(0,0,0,0),0px_67px_13.5px_rgba(0,0,0,0.01),0px_38px_11.5px_rgba(0,0,0,0.03),0px_17px_8.5px_rgba(0,0,0,0.04),0px_4px_4.5px_rgba(0,0,0,0.05)]">
              <Headline />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
