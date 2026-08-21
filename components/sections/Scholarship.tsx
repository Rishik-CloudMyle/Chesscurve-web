import Reveal from "@/lib/Reveal";
import { Container, Heading, PrimaryButton, SecondaryButton } from "../ui";

export default function Scholarship() {
  return (
    <section className="bg-white px-6 py-4">
      <Container>
        <Reveal className="flex flex-col items-center gap-8 overflow-hidden rounded-[32px] bg-peach md:flex-row md:justify-between">
          <div className="max-w-lg px-8 py-12 text-center md:py-16 md:pl-12 md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
              <img src="/assets/scholarship/graduation-cap.png" alt="" className="h-6 w-6" />
              <span className="text-[15px] text-navy">Scholarship</span>
            </span>
            <Heading className="mt-4 text-[clamp(24px,3vw,32px)]">
              Need financial <em>Assistance?</em>
            </Heading>
            <p className="mt-3 text-base leading-relaxed text-ink-soft">
              We reserve every semester for exceptional players on our Scholarship Program. Ask
              our team if you qualify.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <PrimaryButton href="#final-cta">Apply for scholarship</PrimaryButton>
              <SecondaryButton href="#final-cta">Check eligibility</SecondaryButton>
            </div>
          </div>
          <img
            src="/assets/scholarship/graduate-illustration.png"
            alt="ChessCurve scholarship award"
            className="w-full max-w-md shrink-0 md:w-[46%]"
          />
        </Reveal>
      </Container>
    </section>
  );
}
