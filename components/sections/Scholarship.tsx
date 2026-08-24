import Reveal from "@/lib/Reveal";
import { Container, Heading, PrimaryButton, SecondaryButton } from "../ui";

export default function Scholarship() {
  return (
    <section className="bg-white px-6 py-4">
      <Container>
        <Reveal className="flex flex-col items-center overflow-hidden rounded-[32px] bg-peach md:flex-row md:justify-between">
          <div className="max-w-[440px] px-8 py-12 text-center md:py-16 md:pl-16 md:pr-8 md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-2 pr-4 shadow-sm">
              <img src="/assets/scholarship/graduation-cap.png" alt="" className="h-6 w-6" />
              <span className="text-[15px] text-navy">Scholarship</span>
            </span>
            <Heading className="mt-5">
              Need financial <em>Assistance?</em>
            </Heading>
            <p className="mt-4 text-lg leading-7 tracking-[-0.18px] text-ink-soft">
              We reserve seats every semester for exceptional students on our Scholarship Program.
              Ask our team — no child should miss chess.
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3 md:justify-start">
              <PrimaryButton href="#final-cta">Apply for scholarship</PrimaryButton>
              <SecondaryButton href="#final-cta">Check guild</SecondaryButton>
            </div>
          </div>
          <img
            src="/assets/scholarship/graduate-illustration.png"
            alt="ChessCurve scholarship award"
            className="h-[300px] w-full max-w-md shrink-0 object-cover md:h-[508px] md:w-[640px] md:max-w-none"
          />
        </Reveal>
      </Container>
    </section>
  );
}
