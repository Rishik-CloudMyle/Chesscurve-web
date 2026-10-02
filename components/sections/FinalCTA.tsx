import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import LeadCTA from "../LeadCTA";

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";
const SHEEN_WHITE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#fff,#fff)";

/* /program reuses this panel with its own primary label, and points "Talk to
   Our Team" at the landing page's reserve form since it has none of its own. */
export default function FinalCTA({
  primaryLabel = "Reserve My Place",
  teamHref = "#reserve",
  largeMobileTitle = false,
  titleTop = "Start Your Child's",
  titleAccent = "Chess Journey Today.",
  subtitle = "Book Your Free Demo. Experience the ChessCurve difference.",
  secondaryLabel = "Talk to Our Team",
  gameZone = false,
  orangeAccent = false,
}: {
  primaryLabel?: string;
  teamHref?: string;
  /** /program: the mobile frame sets the headline at 38/46 */
  largeMobileTitle?: boolean;
  /** /gamezone passes its own headline, subtitle and secondary CTA label. */
  titleTop?: string;
  titleAccent?: string;
  subtitle?: string;
  secondaryLabel?: string;
  /** /gamezone only: that frame's layout — the headline runs inline (38/46 on
      phones, accent in white there), 8px title→text gap on phones, a 326px
      heading box, 48px full-width phone buttons and the "ChessCurve" badge.
      Every other page keeps the defaults. */
  gameZone?: boolean;
  /** With gameZone: keep the orange accent on phones too (/why-chesscurve). */
  orangeAccent?: boolean;
}) {
  return (
    <section id="final-cta" className="relative bg-[#fcfcfc] text-white">
      {/* Figma runs one unbroken pair of vertical rails down the whole page
         (node 5538:10647); this section was the only gap in them. */}
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <div className="relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] lg:px-6">
        <div className="p-2 lg:p-4">
          <div className="relative flex items-center justify-center overflow-hidden bg-[#0b0b0b]">
            <img decoding="async"
              src="/assets/final-cta/background.webp"
              alt=""
              aria-hidden
              className="absolute inset-0 h-full w-full object-cover"
            />
            {/* Figma dims the photo with a NEUTRAL ~55% black, which lets the
               photo's own warm amber light through (measured: figma ≈ raw
               × 0.435 equally per channel). The old navy multiply cooled the
               whole scene blue. */}
            {/* /gamezone's frame multiplies rgba(26,26,26,0.6): ≈ raw × 0.46 */}
            <div className={`absolute inset-0 ${gameZone ? "bg-black/[0.54]" : "bg-black/55"}`} />

            <Reveal className={`relative flex w-full max-w-[768px] flex-col items-center gap-5 text-center ${gameZone ? "px-4 py-12 lg:py-20" : "px-5 py-14 sm:px-10 sm:py-20"}`}>
              <span className="inline-flex items-center gap-2.5 rounded-[120px] border border-[#e6e6e6]/10 bg-white/10 py-1.5 pl-4 pr-1.5 drop-shadow-[0px_2px_2px_rgba(0,0,0,0.05)]">
                <span className="text-[15px] leading-5 text-white">Start Today</span>
                <span
                  className="inline-flex items-center gap-0.5 rounded-[120px] border border-white/[0.12] py-0.5 pl-1 pr-2 shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#9c33ff]"
                  style={{ backgroundImage: "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)" }}
                >
                  <span className="relative block size-5">
                    <img decoding="async"
                      src="/assets/final-cta/badge-piece.svg"
                      alt=""
                      className="absolute"
                      style={{ left: "4.61px", top: "4.31px", width: "10.39px", height: "14.17px" }}
                    />
                    <img decoding="async"
                      src="/assets/final-cta/badge-crown.svg"
                      alt=""
                      className="absolute"
                      style={{ left: "5.48px", top: "1.53px", width: "7.56px", height: "4.72px" }}
                    />
                  </span>
                  <span className="text-[15px] font-medium leading-5 tracking-[-0.15px] text-white">
                    {gameZone ? "ChessCurve" : "Chesscurve"}
                  </span>
                </span>
              </span>

              <div className={`flex w-full flex-col items-center ${gameZone ? "max-w-[624px] gap-2 lg:gap-4" : "gap-4 px-2 sm:px-8"}`}>
                {gameZone ? (
                <h2 className="text-[38px] font-medium leading-[46px] tracking-[-0.03em] text-white lg:text-[64px] lg:leading-[70px]">
                  {titleTop}{" "}
                  <span
                    className={`-mb-[0.14em] bg-[linear-gradient(106deg,#ff8633_5%,#ff6800_96%)] bg-clip-text pb-[0.14em] font-normal italic text-transparent ${orangeAccent ? "" : "max-lg:bg-none max-lg:text-white"}`}
                    style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                  >
                    {titleAccent}
                  </span>
                </h2>
                ) : (
                <h2 className={`flex flex-col text-[34px] leading-[1.12] sm:text-[48px] lg:text-[64px] lg:leading-[1.1] ${largeMobileTitle ? "max-sm:text-[38px] max-sm:leading-[46px]" : ""}`}>
                  <span className="font-medium tracking-[-0.03em] text-white">
                    {titleTop}
                  </span>
                  <span
                    className="-mb-[0.14em] bg-[linear-gradient(106deg,#ff8633_5%,#ff6800_96%)] bg-clip-text pb-[0.14em] italic tracking-[-0.03em] text-transparent"
                    style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                  >
                    {titleAccent}
                  </span>
                </h2>
                )}
                <p className={gameZone ? "w-full max-w-[500px] text-[16px] leading-6 tracking-[-0.01em] text-white/70 lg:text-[18px] lg:leading-7" : "w-[499px] max-w-full text-[18px] leading-7 tracking-[-0.18px] text-white/70"}>
                  {subtitle}
                </p>
              </div>

              <div className={`flex w-full flex-col items-stretch justify-center gap-3 pt-3 ${gameZone ? "max-w-[326px] lg:w-auto lg:max-w-none lg:flex-row lg:items-center" : "max-w-[360px] sm:w-auto sm:max-w-none sm:flex-row sm:items-center"}`}>
                <LeadCTA
                  plan="final-cta"
                  className={`rounded-[10px] border border-white/[0.12] px-4 ${gameZone ? "py-[11px]" : "py-3"} text-center text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99]`}
                  style={{ backgroundImage: SHEEN_ORANGE }}
                >
                  {primaryLabel}
                </LeadCTA>
                <a
                  href={teamHref}
                  className={`rounded-[10px] border ${gameZone ? "border-[#d3d3d3] py-[11px]" : "border-[#cccdd8] py-3"} px-4 text-center text-[16px] font-semibold leading-6 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-transform hover:scale-[1.02] active:scale-[0.99]`}
                  style={{ backgroundImage: SHEEN_WHITE }}
                >
                  {secondaryLabel}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
