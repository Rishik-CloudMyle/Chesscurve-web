import Reveal from "@/lib/Reveal";
import { Container, Eyebrow, PrimaryButton } from "../ui";

export default function FinalCTA() {
  return (
    <section id="final-cta" className="relative overflow-hidden bg-navy py-20 text-white">
      <div className="absolute inset-0">
        <img
          src="/assets/final-cta/background.png"
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/50 mix-blend-multiply" />
      </div>
      <Container className="relative flex flex-col items-center gap-6 text-center">
        <Reveal className="flex flex-col items-center gap-5">
          <Eyebrow tone="dark">
            Start today
            <span
              className="inline-flex items-center gap-1 rounded-full border border-white/10 py-0.5 pl-1 pr-2 text-sm font-medium text-white shadow-[0_0_0_1px_var(--color-purple-bright)]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(255,255,255,0.2), rgba(255,255,255,0)), linear-gradient(90deg, var(--color-purple), var(--color-purple))",
              }}
            >
              <span className="relative inline-block h-5 w-5">
                <img
                  src="/assets/final-cta/badge-piece.svg"
                  alt=""
                  className="absolute"
                  style={{ left: "4.61px", top: "4.31px", width: "10.39px", height: "14.17px" }}
                />
                <img
                  src="/assets/final-cta/badge-crown.svg"
                  alt=""
                  className="absolute"
                  style={{ left: "5.48px", top: "1.53px", width: "7.56px", height: "4.72px" }}
                />
              </span>
              Chesscurve
            </span>
          </Eyebrow>

          <div className="flex flex-col items-center gap-4 px-4 sm:px-8">
            <h2 className="balance max-w-2xl font-display text-[clamp(32px,6vw,64px)] font-bold leading-[1.1] tracking-tight">
              Start your child&apos;s
              <br />
              <em className="font-serif italic text-orange-bright">chess journey today.</em>
            </h2>
            <p className="max-w-[499px] text-lg leading-relaxed text-white/70">
              Book a free demo. Experience the ChessCurve difference.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-3">
            <PrimaryButton href="#top">Book a free Demo</PrimaryButton>
            <a
              href="#top"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-line-strong bg-white px-6 text-sm font-semibold text-navy shadow-sm transition-transform hover:scale-[1.02] active:scale-[0.99]"
            >
              Talk to our team
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
