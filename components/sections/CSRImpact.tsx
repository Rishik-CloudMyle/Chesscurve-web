import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "Foundation" — desktop 5675:13059, mobile 5675:14556. A mint inset
   panel: the cap-pill eyebrow, a two-tone headline with a green serif accent,
   three stat blocks, and the community illustration.

   This section was clipping badly at 390px. The headline was a flat 48px with
   `whitespace-nowrap` inside `px-10` on an `overflow-hidden` panel — a ~262px
   box holding ~280px of text that was forbidden from wrapping, so it was cut
   off. It now uses SectionHeading's responsive 32/38 → 48/54 and wraps.

   The stats are Figma's `slot` on the heading box: full-width stacked cards on
   mobile (310 x 94, 32/38 values), a centred row from lg.

   Rendered only by /about — app/about/page.tsx is its sole importer — so the
   changes here cannot reach / or /program. */

const STATS = [
  { value: "2,340", label: "Trees planted", bg: "#2489db" },
  { value: "18,700", label: "Meals donated", bg: "#fb9c04" },
  { value: "412", label: "Children sponsored", bg: "#ec1380" },
];

const CAP_PILL = (
  <span className="inline-flex items-center gap-2 rounded-[120px] border border-[#e6e6e6] bg-white py-1.5 pl-1.5 pr-3 drop-shadow-[0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)] lg:pr-4">
    <img src="/assets/csr/graduation-cap.png" alt="" className="size-6 object-contain" />
    <span className="text-[14px] leading-[18px] text-[#0b0b0b] lg:text-body-small">
      ChessCurve Foundation
    </span>
  </span>
);

export default function CSRImpact() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="flex flex-col items-center gap-10 overflow-hidden bg-[#dcf5e8] px-4 pt-12 lg:gap-14 lg:px-4 lg:pt-16">
            <Reveal className="w-full">
              <SectionHeading
                eyebrow={CAP_PILL}
                title={
                  <>
                    Learning with <SerifAccent tone="green">Purpose.</SerifAccent>
                  </>
                }
                description="A portion of every fee goes toward real social impact. When you choose ChessCurve, you're helping build a better future for many."
                slot={
                  <div className="flex w-full flex-col items-center gap-6 pt-5 lg:flex-row lg:flex-wrap lg:justify-center lg:pt-0">
                    {STATS.map((s) => (
                      <div
                        key={s.label}
                        className="flex w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-[16px] px-12 py-3 text-white shadow-[0px_3px_0px_4px_#00063d] lg:w-[240px] lg:px-5"
                        style={{ backgroundColor: s.bg }}
                      >
                        <p className="font-serif text-[32px] italic leading-[38px] tracking-[-0.03em] lg:text-[48px] lg:leading-[54px]">
                          {s.value}
                        </p>
                        <p className="text-[15px] leading-6 lg:text-body-base lg:tracking-[-0.16px]">
                          {s.label}
                        </p>
                      </div>
                    ))}
                  </div>
                }
              />
            </Reveal>

            <Reveal delay={0.15} className="w-full">
              <img
                src="/assets/csr/illustration.webp"
                alt="ChessCurve Foundation kids celebrating together on a globe"
                loading="lazy"
                className="w-full"
              />
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
