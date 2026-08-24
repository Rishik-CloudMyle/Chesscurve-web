import Reveal from "@/lib/Reveal";
import { Container, Heading, PrimaryButton, SecondaryButton } from "../ui";

export default function FutureCTA() {
  return (
    <section className="bg-white py-4">
      <Container>
        <Reveal
          className="relative flex flex-col items-center overflow-hidden rounded-[32px] bg-[#f5f5f5] px-6 py-14 text-center md:px-16 md:py-20"
        >
          <img
            src="/assets/future/cta-piece-left.webp"
            alt=""
            className="pointer-events-none absolute bottom-0 left-0 hidden h-auto w-[212px] md:block"
          />
          <img
            src="/assets/future/cta-piece-right.webp"
            alt=""
            className="pointer-events-none absolute bottom-0 right-[3%] hidden h-auto w-[100px] md:block"
          />
          <div className="relative z-10 mx-auto max-w-[600px] px-2 md:px-10">
            <Heading>
              More than classes. <em>A complete chess ecosystem.</em>
            </Heading>
            <p className="mt-4 text-base leading-6 tracking-[-0.16px] text-ink-soft">
              See how structured learning, AI guidance, live classes, and measurable progress
              come together in one digital classroom.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <PrimaryButton href="#final-cta">Start a free trial</PrimaryButton>
              <SecondaryButton href="#all-classroom">Explore platform</SecondaryButton>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
