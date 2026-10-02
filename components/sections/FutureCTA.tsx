import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import LeadCTA from "../LeadCTA";

/* Figma future CTA (node 5538:9506), 1512 × 424. A flat #f5f5f5 (Gray/200)
   inset panel — no chessboard texture in this revision — with a 40px centred
   headline, a supporting line, two buttons, and a knocked-over king on the
   left / a standing king on the right. */

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";
const SHEEN_WHITE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#fff,#fff)";

export default function FutureCTA() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <div className="relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] lg:px-6">
        {/* Figma's mobile panel spans the full column width (374) — no
           horizontal inset below lg; the old px-2 cost 16px and wrapped
           "More than Classes." onto two lines. */}
        <div className="py-2 lg:p-4">
          {/* Mobile panel per Figma node 5538:12713: px-12 py-48 gap-56 */}
          <Reveal className="relative flex flex-col items-center justify-center gap-14 overflow-hidden bg-[#f5f5f5] px-3 py-12 text-center sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            {/* decorative pieces — Figma <Group> 1204:2305 / 1204:2180 */}
            {/* laptop-and-up only — on mobile these crowd the copy and Figma's
               mobile frame doesn't show them at all */}
            <div
              className="pointer-events-none absolute hidden lg:block"
              style={{ left: "0%", right: "74.36%", top: "36.64%", bottom: "0.11%" }}
            >
              <img decoding="async" src="/assets/future/cta-piece-left.webp" alt="" className="h-full w-full object-contain object-bottom" />
            </div>
            <div
              className="pointer-events-none absolute hidden lg:block"
              style={{ left: "87.82%", right: "0.02%", top: "29.26%", bottom: "-0.11%" }}
            >
              <img decoding="async" src="/assets/future/cta-piece-right.webp" alt="" className="h-full w-full object-contain object-bottom" />
            </div>

            {/* Content Box gap-16 (desc → buttons' pt-12 makes 28px total, per
               node 5538:12714); Figma has no extra inner padding on mobile */}
            <div className="relative z-10 flex w-full max-w-[572px] flex-col items-center gap-4 sm:px-10 lg:gap-5">
              {/* Title + Description gap: 8px mobile (5538:12715), 16px desktop */}
              <div className="flex flex-col items-center gap-2 lg:gap-4">
                {/* Figma "Title + Descripton" (node 5538:12715): 40px/44px,
                   tracking -3%. The Figma frame is 390 wide; "More than
                   Classes." at a flat 40px cannot fit narrower phones (360px
                   Androids), where it broke into four lines — so the size is
                   fluid below 390 (10.26vw = 40px at 390) and capped at 40px.
                   Line-height and tracking are relative so they scale with it. */}
                <h2 className="text-[clamp(32px,10.26vw,40px)] leading-[1.1] tracking-[-0.03em] text-[#0b0b0b]">
                  <span className="font-medium">
                    More than Classes.
                    <br />A Complete{" "}
                  </span>
                  <span
                    className="bg-[linear-gradient(140deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
                    style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                  >
                    Chess Ecosystem.
                  </span>
                </h2>
                <p className="max-w-[480px] text-[16px] leading-6 text-[#535353]">
                  See how structured learning, AI guidance, live classes, and measurable progress
                  come together in one digital classroom.
                </p>
              </div>

              {/* Figma mobile stacks these full-width; side by side from sm */}
              <div className="flex w-full flex-col items-stretch gap-3 pt-3 text-center sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:justify-center">
                <LeadCTA plan="future-cta" className="rounded-[10px] border border-white/[0.12] px-4 py-2 text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99]" style={{ backgroundImage: SHEEN_ORANGE }}>
                  Grab me Seat
                </LeadCTA>
                {/* the old hover:bg-[#fafafa] set background-COLOR, painted under
                   the opaque SHEEN_WHITE background-image — it never showed. */}
                <a
                  href="#ai-classroom"
                  className="rounded-[10px] border border-[#d3d3d3] px-4 py-2 text-[16px] font-semibold leading-6 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-colors hover:border-[#a3a3a3]"
                  style={{ backgroundImage: SHEEN_WHITE }}
                >
                  Explore platform
                </a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* the full-column #f5f5f5 panel sits exactly on PageGrid's rails on
           mobile and paints them out — re-draw them above it at the same
           gutter offsets (px-2 below lg, px-6 at lg, matching PageGrid). */}
        <span aria-hidden className="pointer-events-none absolute inset-y-0 left-2 w-px bg-[#e6e6e6] lg:left-6" />
        <span aria-hidden className="pointer-events-none absolute inset-y-0 right-2 w-px bg-[#e6e6e6] lg:right-6" />
      </div>
    </section>
  );
}
