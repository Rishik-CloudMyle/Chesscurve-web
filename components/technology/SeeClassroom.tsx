import Reveal from "@/lib/Reveal";
import LeadCTA from "../LeadCTA";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";
import { BTN_ORANGE, BTN_WHITE, SHEEN_ORANGE, SHEEN_PURPLE, SHEEN_WHITE } from "./shared";

/* Figma "Experience ChessCurve": heading box and CTAs, Cheeku saying hello
   with the "Meet Me Now" button, then the classroom band (design art: the
   session screen between the green/orange blobs and the pedestal pieces). */

const MEET =
  "rounded-[10px] border border-white/[0.12] px-5 py-2.5 text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#9c33ff] transition-transform hover:scale-[1.02] lg:text-[18px] lg:leading-7";

export default function SeeClassroom() {
  return (
    <section id="see-classroom" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <Reveal className="px-2 pb-8 pt-[46px] lg:pb-[98px] lg:pt-20">
          <SectionHeading
            tone="blue"
            eyebrow="Experience ChessCurve"
            titleClassName="text-[30px] leading-[36px] tracking-[-0.03em] lg:text-heading-large lg:leading-[54px]"
            title={
              <>
                See the Classroom. Experience the <SerifAccent block={false} className="pb-[0.14em] -mb-[0.14em]">Difference.</SerifAccent>
              </>
            }
            description="Explore the technology that powers every student's ChessCurve journey."
          />
          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
            <a href="#top" className={BTN_ORANGE} style={{ backgroundImage: SHEEN_ORANGE }}>
              Explore the Digital Classroom
            </a>
            <LeadCTA plan="technology-classroom" className={BTN_WHITE} style={{ backgroundImage: SHEEN_WHITE }}>
              Book Your Free Demo
            </LeadCTA>
          </div>
        </Reveal>

        {/* desktop / tablet */}
        <div className="relative hidden md:block">
          <img decoding="async"
            src="/assets/technology/hello-robot.webp"
            alt="Cheeku waving hello"
            className="pointer-events-none absolute"
            style={{ right: `${(63 / 1280) * 100}%`, bottom: `calc(100% - ${(5 / 560) * 100}%)`, width: `${(275 / 1280) * 100}%` }}
          />
          <img decoding="async"
            src="/assets/technology/classroom-band.webp"
            alt="The ChessCurve digital classroom during a live session"
            width={1280}
            height={560}
            className="block h-auto w-full"
          />
          {/* the design's "Meet Me Now" button, made live over its drawn position */}
          <LeadCTA
            plan="technology-meet"
            className="absolute rounded-[10px]"
            style={{
              left: `${(1033 / 1280) * 100}%`,
              top: `${(13 / 560) * 100}%`,
              width: `${(148 / 1280) * 100}%`,
              height: `${(49 / 560) * 100}%`,
            }}
          >
            <span className="sr-only">Meet Me Now</span>
          </LeadCTA>
        </div>

        {/* phone */}
        <div className="flex flex-col items-center md:hidden">
          <img decoding="async" src="/assets/technology/m-hello-robot.webp" alt="Cheeku waving hello" className="w-[230px]" />
          <LeadCTA plan="technology-meet" className={`${MEET} -mt-1 ml-[70px]`} style={{ backgroundImage: SHEEN_PURPLE }}>
            Meet Me Now
          </LeadCTA>
          <img decoding="async"
            src="/assets/technology/m-classroom.webp"
            alt="The ChessCurve digital classroom during a live session"
            width={374}
            height={220}
            className="mt-3 block h-auto w-full"
          />
        </div>
      </Container>
      {/* rails and bottom rule redrawn above the classroom artwork, which otherwise hides them */}
      <PageGrid chessboard={false} className="z-10" mobileGutter />
      <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px bg-[#e6e6e6]" />
    </section>
  );
}
