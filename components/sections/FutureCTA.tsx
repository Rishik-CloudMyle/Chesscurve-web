import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";

/* Figma "Struggle Section" / future CTA (node 869:4200), 1512 × 424.
   A #f5f5f5 inset panel (16px) with a faint chessboard, a 40px centred
   headline, a supporting line, two buttons, and a knocked-over king on the
   left / a standing king on the right. */

const CHECKER =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23efefef'/%3E%3Crect y='80' width='80' height='80' fill='%23efefef'/%3E%3C/svg%3E\")";

const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";
const SHEEN_WHITE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#fff,#fff)";

export default function FutureCTA() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-6">
        <div className="p-4">
          <Reveal className="relative flex flex-col items-center justify-center gap-10 overflow-hidden bg-[#f5f5f5] px-6 py-14 text-center sm:gap-14 sm:px-10 sm:py-16 lg:px-16 lg:py-20">
            {/* faint chessboard, solid toward the top */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundColor: "#f5f5f5",
                backgroundImage: `linear-gradient(to bottom, #f5f5f5 0%, rgba(245,245,245,0) 100%), ${CHECKER}`,
                backgroundSize: "auto, 160px 160px",
              }}
            />

            {/* decorative pieces — Figma <Group> 1204:2305 / 1204:2180 */}
            {/* laptop-and-up only — on mobile these crowd the copy and Figma's
               mobile frame doesn't show them at all */}
            <div
              className="pointer-events-none absolute hidden lg:block"
              style={{ left: "0%", right: "74.36%", top: "36.64%", bottom: "0.11%" }}
            >
              <img src="/assets/future/cta-piece-left.webp" alt="" className="h-full w-full object-contain object-bottom" />
            </div>
            <div
              className="pointer-events-none absolute hidden lg:block"
              style={{ left: "87.82%", right: "0.02%", top: "29.26%", bottom: "-0.11%" }}
            >
              <img src="/assets/future/cta-piece-right.webp" alt="" className="h-full w-full object-contain object-bottom" />
            </div>

            <div className="relative z-10 flex w-full max-w-[572px] flex-col items-center gap-5 px-2 sm:px-10">
              <div className="flex flex-col items-center gap-4">
                {/* Figma (node 5538:9509) breaks after "Classes." and keeps
                   "A Complete" in medium roman — only "Chess Ecosystem." is
                   the serif italic. */}
                <h2 className="text-[28px] leading-[1.15] tracking-[-1.2px] text-[#0b0b0b] sm:text-[34px] lg:text-[40px] lg:leading-[44px]">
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
                <a
                  href="#final-cta"
                  className="rounded-[10px] border border-white/[0.12] px-4 py-2 text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99]"
                  style={{ backgroundImage: SHEEN_ORANGE }}
                >
                  Grab me Seat
                </a>
                {/* the old hover:bg-[#fafafa] set background-COLOR, painted under
                   the opaque SHEEN_WHITE background-image — it never showed. */}
                <a
                  href="#ai-classroom"
                  className="rounded-[10px] border border-[#d3d3d3] px-4 py-2 text-[16px] font-semibold leading-6 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-colors hover:border-[#a3a3a3]"
                  style={{ backgroundImage: SHEEN_WHITE }}
                >
                  Explore Platform
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
