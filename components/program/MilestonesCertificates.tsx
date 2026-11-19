import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "ChessCurve Graduation Certificates".

   A #0b0b0b panel inset 16px in the column. The top part carries an 80px
   dark chessboard that fades out toward a full-width #363636 hairline; below
   it, three #272727 cards (16px inset, 16px apart), each an icon + 20px title
   over the certificate itself. The certificate and the header icons are the
   design's own artwork, exported from the frame. */

/* the design's dark tile: #222222 / #161616 squares, 80px (40px on phones) */
const BOARD =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect width='160' height='160' fill='%23161616'/%3E%3Crect width='80' height='80' fill='%23222222'/%3E%3Crect x='80' y='80' width='80' height='80' fill='%23222222'/%3E%3C/svg%3E\")";
const FADE = "linear-gradient(to bottom, rgba(11,11,11,0) 0%, rgba(11,11,11,0.55) 55%, #0b0b0b 100%)";

const CERTIFICATES = [
  { badge: "Mid-Semester Certificate", icon: "/assets/program/cert-calendar.png" },
  { badge: "Graduation Certificate", icon: "/assets/program/cert-cap.png" },
  { badge: "Post-Graduation Certificate", icon: "/assets/program/cert-crown.png" },
];

export default function MilestonesCertificates() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="relative overflow-hidden bg-[#0b0b0b]">
            {/* heading area: board fading into the panel */}
            <div className="relative border-b border-white/20 px-2 pb-10 pt-12 lg:border-[#363636] lg:pb-[60px] lg:pt-20">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 [background-size:auto,80px_80px] lg:[background-size:auto,160px_160px]"
                style={{ backgroundImage: `${FADE}, ${BOARD}`, backgroundPosition: "left top" }}
              />
              <Reveal className="relative">
                <SectionHeading
                descriptionClassName="tracking-[-0.01em]"
                eyebrowClassName="max-lg:text-[14px] max-lg:leading-[18px]"
                  tone="pink"
                  eyebrow="ChessCurve Graduation Certificates"
                  onDark
                  // the design sets "Official Academic Milestones," on one line
                  titleClassName="text-[32px] leading-[38px] tracking-[-0.03em] lg:max-w-[700px] lg:text-heading-large lg:leading-[54px]"
                  title={
                    <>
                      Official Academic Milestones,{" "}
                      <SerifAccent block={false} className="pb-[0.14em] -mb-[0.14em] lg:block">
                        Recognised at Every Stage.
                      </SerifAccent>
                    </>
                  }
                  description="Milestones worth celebrating. Achievements worth remembering."
                />
              </Reveal>
            </div>

            {/* certificates */}
            <div className="grid grid-cols-1 gap-3 p-4 md:grid-cols-3 md:gap-4">
              {CERTIFICATES.map((c, i) => (
                <Reveal key={c.badge} delay={i * 0.1}>
                  {/* phones: Figma mobile card — 4px frame, 16px header, 224px image box
                     holding the 318 × 219 certificate centred (2.5px low) */}
                  <div className="flex h-full flex-col rounded-[16px] border border-white/20 bg-[#272727] p-1 md:border-[#3a3a3a] md:p-3">
                    <div className="flex items-center gap-3 p-4 md:px-2.5 md:pb-4 md:pt-3">
                      <img decoding="async" src={c.icon} alt="" className="size-6 md:size-7" />
                      <span className="whitespace-nowrap text-[20px] font-medium leading-7 tracking-[-0.01em] text-white md:text-[15px] md:font-normal lg:text-[17px] xl:text-[20px]">
                        {c.badge}
                      </span>
                    </div>
                    <div className="relative h-[224px] overflow-hidden rounded-[12px] md:hidden">
                      <img decoding="async"
                        src="/assets/program/certificate.webp"
                        alt={`ChessCurve ${c.badge.toLowerCase()} awarded to Priya Sharma`}
                        className="absolute left-1/2 top-[calc(50%+2.5px)] h-[219px] w-[318px] max-w-none -translate-x-1/2 -translate-y-1/2 rounded-[8px] bg-white object-cover"
                      />
                    </div>
                    <img decoding="async"
                      src="/assets/program/certificate.webp"
                      alt={`ChessCurve ${c.badge.toLowerCase()} awarded to Priya Sharma`}
                      width={736}
                      height={506}
                      className="hidden h-auto w-full rounded-[4px] md:block"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
