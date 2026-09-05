import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";

/* Figma "Country Section" (node 5538:9860), 1512 × 406. An 8×5 checkerboard
   grid of country chips (flag + name), with a solid white "Empowering minds
   across 50+ Countries" panel overlaid on top of the middle 4×3 block on
   desktop. Sits directly before the reserve form (node 5538:9993). */

const SVG = "/assets/countries";
const PNG = "/assets/country-badges/v2";

const FLAG: Record<string, string> = {
  India: `${SVG}/india.svg`,
  "United States": `${SVG}/us.svg`,
  "United Kingdom": `${SVG}/uk.svg`,
  UAE: `${SVG}/uae.svg`,
  Canada: `${SVG}/canada.svg`,
  Australia: `${SVG}/australia.svg`,
  Germany: `${SVG}/germany.svg`,
  France: `${SVG}/france.svg`,
  Spain: `${SVG}/spain.svg`,
  Anguilla: `${PNG}/anguilla.png`,
  Antigua: `${PNG}/antigua.png`,
  Scotland: `${PNG}/scotland.png`,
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
  Guinea: `${PNG}/guinea-bissau.png`,
  Gabon: `${PNG}/gabon.png`,
};

// row-major, 8 per row — the exact 8×5 grid from Figma
const GRID = [
  "India", "United States", "United Kingdom", "UAE", "Canada", "Australia", "Germany", "France",
  "Anguilla", "Antigua", "United Kingdom", "UAE", "Canada", "Australia", "United Kingdom", "Scotland",
  "Angola", "Bonaire", "United Kingdom", "UAE", "Canada", "Australia", "Spain", "Wales",
  "Malaysia", "Cook Islands", "United Kingdom", "UAE", "Canada", "Australia", "Curaçao", "Korea",
  "Kenya", "Vatican City", "Ghana", "Argentina", "Northern Ireland", "Australia", "Guinea", "Gabon",
];

function Chip({ name, i }: { name: string; i: number }) {
  const row = Math.floor(i / 8);
  const col = i % 8;
  const shaded = (row + col) % 2 === 1;
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 border border-[#e5e5e5] py-5 ${
        shaded ? "bg-[#f5f5f5]" : "bg-white"
      }`}
    >
      <img src={FLAG[name]} alt="" className="h-5 w-[27px] shrink-0 rounded-[3px] object-cover" />
      <p className="text-center text-[14px] leading-5 tracking-[-0.14px] text-[#00063d]">{name}</p>
    </div>
  );
}

function Headline() {
  return (
    <h2 className="text-[26px] leading-[1.2] sm:text-[36px] lg:text-[40px] lg:leading-[1.15]">
      <span className="font-medium tracking-[-1.2px] text-[#0b0b0b]">Empowering minds across</span>{" "}
      <span
        className="bg-[linear-gradient(100deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic tracking-[-0.96px] text-transparent"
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
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] px-6">
        <div className="py-16">
          {/* mobile / tablet: headline above a simplified grid */}
          <Reveal className="flex flex-col items-center gap-10 text-center lg:hidden">
            <Headline />
            <div className="grid w-full grid-cols-3 overflow-hidden rounded-[16px] border border-[#e5e5e5] sm:grid-cols-4">
              {GRID.slice(0, 12).map((name, i) => (
                <Chip key={i} name={name} i={i} />
              ))}
            </div>
          </Reveal>

          {/* desktop: full 8×5 grid with the headline overlaid on the centre */}
          <Reveal className="relative hidden overflow-hidden rounded-[16px] border border-[#e5e5e5] lg:grid lg:grid-cols-8">
            {GRID.map((name, i) => (
              <Chip key={i} name={name} i={i} />
            ))}
            <div className="absolute left-[25%] top-[20.2%] flex h-[59.6%] w-1/2 flex-col items-center justify-center gap-1 bg-white text-center">
              <Headline />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
