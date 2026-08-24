import Reveal from "@/lib/Reveal";
import { Container, Heading } from "../ui";

const BASE = "/assets/country-badges/v2";

// The real Figma design is an 8×5 grid of flag chips with the heading
// overlaid across the center 4×3 cells (many chips repeat the same country —
// that's how the source file has it, not a mistake introduced here).
const GRID: ({ flag: string; name: string } | null)[] = [
  { flag: `${BASE}/india.png`, name: "India" },
  { flag: `${BASE}/us.png`, name: "United States" },
  { flag: `${BASE}/uk.png`, name: "United Kingdom" },
  { flag: `${BASE}/uae.png`, name: "UAE" },
  { flag: `${BASE}/canada.png`, name: "Canada" },
  { flag: `${BASE}/australia.png`, name: "Australia" },
  { flag: `${BASE}/germany.png`, name: "Germany" },
  { flag: `${BASE}/france.png`, name: "France" },

  { flag: `${BASE}/anguilla.png`, name: "Anguilla" },
  { flag: `${BASE}/antigua.png`, name: "Antigua" },
  null,
  null,
  null,
  null,
  { flag: `${BASE}/uk.png`, name: "United Kingdom" },
  { flag: `${BASE}/scotland.png`, name: "Scotland" },

  { flag: `${BASE}/angola.png`, name: "Angola" },
  { flag: `${BASE}/bonaire.png`, name: "Bonaire" },
  null,
  null,
  null,
  null,
  { flag: `${BASE}/spain.png`, name: "Spain" },
  { flag: `${BASE}/wales.png`, name: "Wales" },

  { flag: `${BASE}/malaysia.png`, name: "Malaysia" },
  { flag: `${BASE}/cook-islands.png`, name: "Cook Islands" },
  null,
  null,
  null,
  null,
  { flag: `${BASE}/curacao.png`, name: "Curaçao" },
  { flag: `${BASE}/korea.png`, name: "Korea" },

  { flag: `${BASE}/kenya.png`, name: "Kenya" },
  { flag: `${BASE}/vatican.png`, name: "Vatican City" },
  { flag: `${BASE}/ghana.png`, name: "Ghana" },
  { flag: `${BASE}/argentina.png`, name: "Argentina" },
  { flag: `${BASE}/northern-ireland.png`, name: "N. Ireland" },
  { flag: `${BASE}/uk.png`, name: "Australia" },
  { flag: `${BASE}/guinea-bissau.png`, name: "Guinea" },
  { flag: `${BASE}/gabon.png`, name: "Gabon" },
];

export default function CountryBadges() {
  return (
    <section className="bg-white px-6 py-4">
      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-line bg-white">
          <Reveal stagger className="grid grid-cols-4 divide-x divide-y divide-line sm:grid-cols-8">
            {GRID.map((c, i) =>
              c ? (
                <div
                  key={i}
                  className="flex aspect-[158.5/80] flex-col items-center justify-center gap-1.5 bg-white"
                >
                  <img src={c.flag} alt="" className="h-5 w-5 rounded-full object-cover" />
                  <p className="whitespace-nowrap text-sm tracking-[-0.14px] text-navy">{c.name}</p>
                </div>
              ) : (
                <div key={i} className="hidden bg-paper-muted sm:block" />
              )
            )}
          </Reveal>

          <div className="pointer-events-none absolute inset-0 hidden items-center justify-center sm:flex">
            <Reveal className="flex max-w-[540px] flex-col items-center gap-2 bg-white px-10 py-6 text-center">
              <Heading className="!leading-[1.1] !tracking-[-1.44px]">
                Empowering mind across <em>50+ Countries</em>
              </Heading>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
