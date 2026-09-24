import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";

/* Same frame as About's Vision/Mission: a #f5f5f5 panel inset in the column,
   with the pedestal pieces standing on the panel floor at both corners. The
   piece PNGs carry a #f5f5f5 ground, so they must sit ON that panel — floated
   at the viewport edges over #fbfbfb they showed as grey boxes. */

export default function Philosophy() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="relative flex w-full flex-col items-center overflow-hidden bg-[#f5f5f5] px-2 py-12 lg:px-4 lg:py-20">
            <img
              src="/assets/about/vision-pieces-left.png"
              alt=""
              aria-hidden
              className="pointer-events-none absolute bottom-0 left-0 hidden lg:block lg:w-[160px]"
            />
            <img
              src="/assets/about/vision-pieces-right.png"
              alt=""
              aria-hidden
              className="pointer-events-none absolute bottom-0 right-0 hidden lg:block lg:w-[160px]"
            />

            <Reveal className="relative mx-auto flex max-w-[760px] flex-col items-center gap-5 px-4 text-center">
              {/* Eyebrow Pill */}
              <div className="inline-flex items-center rounded-full bg-[#ec1380] px-4 py-1.5 shadow-[0px_4px_16px_rgba(236,19,128,0.35)]">
                <span className="text-[13px] font-semibold text-white">Our Philosophy</span>
              </div>

              {/* Heading */}
              <h2 className="flex flex-col text-[34px] font-medium leading-[1.12] tracking-[-1px] text-[#0b0b0b] sm:text-[46px] lg:text-[54px] lg:leading-[1.1]">
                <span>Learn with Purpose.</span>
                <span
                  className="bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent font-normal"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  Graduate with Pride.
                </span>
              </h2>

              {/* Subtitle */}
              <p className="max-w-[580px] text-[16px] leading-7 tracking-[-0.15px] text-[#535353] sm:text-[18px]">
                Chess should be learned like any great discipline, with structure, progression, practice,
                and mastery.
              </p>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
