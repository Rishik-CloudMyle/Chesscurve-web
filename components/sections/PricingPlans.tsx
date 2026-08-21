import Reveal from "@/lib/Reveal";
import { Container, Heading, PrimaryButton, SecondaryButton } from "../ui";

const PLANS = [
  {
    name: "Group Plan",
    tag: "Collaborative learning",
    price: "₹1,999",
    was: "₹2,999",
    features: ["Small interactive batches", "AI digital classroom", "Semester curriculum", "Monthly parent-mentor meeting", "Graduation ceremony"],
    cta: "Choose group plan",
    highlight: false,
    check: "/assets/pricing/check-orange.svg",
  },
  {
    name: "Buddy Plan",
    tag: "Learn together, better",
    price: "₹3,499",
    was: "₹4,750",
    features: ["Everything in Group, plus", "Dedicated relationship manager", "Personalized learning plan", "Monthly parent-mentor meeting", "Graduation ceremony"],
    cta: "Choose buddy plan",
    highlight: true,
    check: "/assets/pricing/check-purple.svg",
  },
  {
    name: "Individual Plan",
    tag: "1:1 with a FIDE coach",
    price: "₹4,999",
    was: "₹6,800",
    features: ["Personalized 1:1 coaching", "Everything in Buddy, plus", "Priority doubt-solving", "Dedicated relationship manager", "Graduation ceremony"],
    cta: "Choose individual plan",
    highlight: false,
    check: "/assets/pricing/check-pink.svg",
  },
];

export default function PricingPlans() {
  return (
    <section id="pricing" className="bg-paper-muted py-20">
      <Container className="flex flex-col items-center text-center">
        <Reveal className="flex flex-col items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
            <img src="/assets/pricing/graduation-cap.png" alt="" className="h-6 w-6" />
            <span className="text-[15px] text-navy">Our pricing</span>
          </span>
          <Heading>
            World-class chess education. <em>Surprisingly affordable.</em>
          </Heading>
          <p className="max-w-xl text-ink-soft">
            Premium coaching, advanced technology, and a structured graduation system — at a
            price every family can access.
          </p>
        </Reveal>

        <Reveal stagger className="mt-12 grid w-full gap-6 md:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={`flex flex-col rounded-3xl border p-6 text-left ${
                p.highlight ? "border-orange bg-white shadow-xl md:-translate-y-3" : "border-line bg-white"
              }`}
            >
              {p.highlight && (
                <span className="mb-3 w-fit rounded-full bg-orange px-3 py-1 text-[11px] font-bold text-white">
                  Most popular
                </span>
              )}
              <p className="text-xs font-semibold uppercase tracking-wide text-purple">{p.tag}</p>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">{p.name}</h3>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-mono text-3xl font-bold text-ink">{p.price}</span>
                <span className="font-mono text-sm text-ink-faint line-through">{p.was}</span>
              </div>
              <ul className="mt-5 flex flex-col gap-2.5">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-ink-soft">
                    <img src={p.check} alt="" className="mt-0.5 h-4 w-4 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                {p.highlight ? (
                  <PrimaryButton href="#final-cta" className="w-full">
                    {p.cta}
                  </PrimaryButton>
                ) : (
                  <SecondaryButton href="#final-cta" className="w-full">
                    {p.cta}
                  </SecondaryButton>
                )}
              </div>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
