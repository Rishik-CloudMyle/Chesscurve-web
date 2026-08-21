import Reveal from "@/lib/Reveal";
import { Container, Eyebrow } from "../ui";

const STATS = [
  { value: "2,340", label: "Trees planted", bg: "#2489db" },
  { value: "18,700", label: "Meals donated", bg: "#fb9c04" },
  { value: "412", label: "Children sponsored", bg: "#ec1380" },
];

export default function CSRImpact() {
  return (
    <section className="bg-mint pt-16">
      <Container className="flex flex-col items-center gap-10 text-center">
        <Reveal className="flex max-w-[768px] flex-col items-center gap-5">
          <Eyebrow>
            <img src="/assets/csr/graduation-cap.png" alt="" className="h-6 w-6" />
            ChessCurve Foundation
          </Eyebrow>
          <div className="flex flex-col items-center gap-4">
            <h2 className="balance font-display text-[clamp(28px,4vw,42px)] font-bold leading-[1.12] tracking-tight text-navy">
              Learning with
              <br />
              <em className="font-serif italic not-italic text-navy [font-style:italic]">
                purpose.
              </em>
            </h2>
            <p className="max-w-[622px] text-lg leading-relaxed text-ink-soft">
              A portion of every fee goes toward real social impact. When you choose ChessCurve,
              you&apos;re helping build a better future for many.
            </p>
          </div>
        </Reveal>

        <Reveal stagger className="flex flex-wrap items-center justify-center gap-6">
          {STATS.map((s) => (
            <div
              key={s.label}
              className="flex w-[240px] flex-col items-center gap-2 rounded-2xl px-5 py-3 text-white shadow-[0_3px_0_4px_var(--color-navy)]"
              style={{ backgroundColor: s.bg }}
            >
              <p className="font-serif text-5xl leading-[54px] tracking-tight">{s.value}</p>
              <p className="text-base tracking-tight">{s.label}</p>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.15} className="w-full">
          <img
            src="/assets/csr/illustration.png"
            alt="ChessCurve Foundation kids celebrating together on a globe"
            className="w-full"
          />
        </Reveal>
      </Container>
    </section>
  );
}
