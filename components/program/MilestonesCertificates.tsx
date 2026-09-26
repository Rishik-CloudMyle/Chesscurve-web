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

const BOARD =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.07'/%3E%3Crect y='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.07'/%3E%3C/svg%3E\")";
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
            <div className="relative border-b border-[#363636] px-2 pb-12 pt-12 lg:pb-[60px] lg:pt-20">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{ backgroundImage: `${FADE}, ${BOARD}`, backgroundSize: "auto, 160px 160px", backgroundPosition: "left top" }}
              />
              <Reveal className="relative">
                <SectionHeading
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
            <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-3">
              {CERTIFICATES.map((c, i) => (
                <Reveal key={c.badge} delay={i * 0.1}>
                  <div className="flex h-full flex-col rounded-[16px] border border-[#3a3a3a] bg-[#272727] p-3">
                    <div className="flex items-center gap-3 px-2.5 pb-4 pt-3">
                      <img src={c.icon} alt="" className="size-7" />
                      <span className="text-[18px] leading-6 tracking-[-0.01em] text-white lg:text-[20px] lg:leading-7">
                        {c.badge}
                      </span>
                    </div>
                    <img
                      src="/assets/program/certificate.webp"
                      alt={`ChessCurve ${c.badge.toLowerCase()} awarded to Priya Sharma`}
                      width={736}
                      height={506}
                      className="block h-auto w-full rounded-[4px]"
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
