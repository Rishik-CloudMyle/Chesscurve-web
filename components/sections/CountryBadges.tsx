import Reveal from "@/lib/Reveal";
import { Container, Heading } from "../ui";

const COUNTRIES = [
  { flag: "/assets/country-badges/flag-india.svg", name: "India" },
  { flag: "/assets/country-badges/flag-united-states.svg", name: "United States" },
  { flag: "/assets/country-badges/flag-united-kingdom.svg", name: "United Kingdom" },
  { flag: "/assets/country-badges/flag-uae.svg", name: "UAE" },
  { flag: "/assets/country-badges/flag-canada.svg", name: "Canada" },
  { flag: "/assets/country-badges/flag-australia.svg", name: "Australia" },
  { flag: "/assets/country-badges/flag-germany.svg", name: "Germany" },
  { flag: "/assets/country-badges/flag-france.svg", name: "France" },
  { flag: "/assets/country-badges/flag-spain.svg", name: "Spain" },
  { flag: "/assets/country-badges/flag-singapore.svg", name: "Singapore" },
];

export default function CountryBadges() {
  return (
    <section className="bg-white px-6 py-4">
      <Container>
        <div className="flex flex-col items-center gap-14 rounded-2xl bg-paper-muted pt-16">
          <Reveal className="flex max-w-[540px] flex-col items-center gap-5 px-10 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
              <img src="/assets/country-badges/graduation-cap.png" alt="" className="h-6 w-6" />
              <span className="text-[15px] text-navy">Trusted by</span>
            </span>
            <Heading className="!leading-[1.1] !tracking-[-1.44px]">
              Empowering mind across <em>50+ Countries</em>
            </Heading>
          </Reveal>

          <Reveal stagger className="flex w-full flex-wrap items-stretch overflow-hidden">
            {COUNTRIES.map((c, i) => (
              <div
                key={c.name}
                className={`flex flex-1 min-w-[110px] flex-col items-center justify-center gap-1.5 border-y border-line px-4 py-3 ${
                  i % 2 === 1 ? "bg-paper-muted" : "bg-white"
                }`}
              >
                <img src={c.flag} alt="" className="h-5 w-5 rounded-full object-cover" />
                <p className="whitespace-nowrap text-sm tracking-[-0.14px] text-navy">{c.name}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
