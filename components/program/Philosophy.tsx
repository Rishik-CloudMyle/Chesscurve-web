import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "Our Philosophy": a #f5f5f5 panel inset 16px in the column (1248 ×
   473 on desktop) with the heading box centred at 120px padding, and the two
   pedestal groups standing 16px in from the panel's bottom corners — king,
   rook, pawn stepping down on the left; knight, bishop, queen stepping up on
   the right. The pieces are the design's own art; mobile shows the panel only. */

export default function Philosophy() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="relative overflow-hidden bg-[#f5f5f5] px-2 py-12 lg:px-4 lg:py-[120px]">
            <img decoding="async"
              src="/assets/program/pieces-phil-left.png"
              alt=""
              aria-hidden
              width={202}
              height={302}
              className="pointer-events-none absolute bottom-4 left-4 hidden w-[160px] lg:block xl:w-[202px]"
            />
            <img decoding="async"
              src="/assets/program/pieces-phil-right.png"
              alt=""
              aria-hidden
              width={207}
              height={302}
              className="pointer-events-none absolute bottom-4 right-4 hidden w-[164px] lg:block xl:w-[207px]"
            />

            <Reveal className="relative">
              <SectionHeading
                descriptionClassName="tracking-[-0.01em]"
                eyebrowClassName="max-lg:text-[14px] max-lg:leading-[18px]"
                tone="pink"
                eyebrow="Our Philosophy"
                title={
                  <>
                    Learn with Purpose.
                    <SerifAccent className="pb-[0.14em] -mb-[0.14em]">Graduate with Pride.</SerifAccent>
                  </>
                }
                description="Chess should be learned like any great discipline, with structure, progression, practice, and mastery."
              />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
