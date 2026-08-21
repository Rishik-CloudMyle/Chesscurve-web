import Reveal from "@/lib/Reveal";
import { Container, Heading, PrimaryButton, SecondaryButton } from "../ui";

export default function FutureCTA() {
  return (
    <section className="bg-white py-20">
      <Container>
        <Reveal
          className="relative flex flex-col items-center gap-8 overflow-hidden rounded-[32px] bg-paper-muted px-6 py-14 text-center md:min-h-[420px] md:justify-center md:px-8 md:py-20"
        >
          <div className="flex items-end justify-center gap-3 md:hidden">
            <img src="/assets/future/piece-a.svg" alt="" className="h-28 w-auto" />
            <img src="/assets/future/piece-b.svg" alt="" className="h-32 w-auto" />
          </div>
          <img
            src="/assets/future/piece-a.svg"
            alt=""
            className="pointer-events-none absolute bottom-0 left-2 hidden h-[240px] w-auto md:block lg:left-6 lg:h-[300px]"
          />
          <img
            src="/assets/future/piece-b.svg"
            alt=""
            className="pointer-events-none absolute bottom-0 right-4 hidden h-[260px] w-auto md:block lg:right-10 lg:h-[320px]"
          />
          <div className="relative z-10 mx-auto max-w-[572px] px-2 md:px-10">
            <Heading className="!text-navy text-[clamp(28px,4vw,40px)]">
              Experience the future of <em>chess learning.</em>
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
