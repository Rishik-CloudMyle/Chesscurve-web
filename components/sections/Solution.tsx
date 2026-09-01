import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";

// Figma "Solution Section" (node 769:307), 1512 × 892.
// Black #0a0a0a panel (1248 wide, 16px inset). A full dark chessboard fills it;
// a black gradient covers the middle so the pattern only reads at the top and
// bottom edges (Figma "Pattern" 769:471 + "Rectangle 24482/24483").
const DARK_CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='156' height='156'%3E%3Crect x='78' width='78' height='78' fill='%23181818'/%3E%3Crect y='78' width='78' height='78' fill='%23181818'/%3E%3C/svg%3E\")";

export default function Solution() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />

      <div className="relative mx-auto w-full max-w-[1328px] px-6">
        <div className="p-4">
          <div className="relative overflow-hidden bg-[#0a0a0a]">
            {/* full dark chessboard */}
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundColor: "#0a0a0a",
                backgroundImage: DARK_CHESS,
                backgroundSize: "156px 156px",
              }}
            />
            {/* black gradient — solid through the middle, clear at top + bottom
               so only the edge bands of the chessboard show */}
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(10,10,10,0) 0%, #0a0a0a 24%, #0a0a0a 68%, rgba(10,10,10,0) 100%)",
              }}
            />

            <div className="relative flex flex-col items-center gap-12 px-16 py-[120px]">
              <Reveal className="flex max-w-[732px] flex-col items-center gap-5 text-center">
                <span className="inline-flex items-center gap-2.5 rounded-[120px] border border-white/10 bg-white/10 py-1.5 pl-4 pr-1.5">
                  <span className="text-[15px] leading-5 text-white">For that we built</span>
                  <span
                    className="inline-flex items-center gap-0.5 rounded-[120px] border border-white/[0.12] py-0.5 pl-1 pr-2 shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#ff6800]"
                    style={{ backgroundImage: "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)" }}
                  >
                    <span className="relative block size-5">
                      <img src="/assets/solution/logo-mark-1.svg" alt="" className="absolute" style={{ left: 4.6, top: 4.3, width: 10.4, height: 14.2 }} />
                      <img src="/assets/solution/logo-mark-2.svg" alt="" className="absolute" style={{ left: 5.5, top: 1.5, width: 7.6, height: 4.7 }} />
                    </span>
                    <span className="text-[15px] font-medium leading-5 tracking-[-0.15px] text-white">Chesscurve</span>
                  </span>
                </span>

                <h2 className="text-[40px] font-medium leading-[1.3] tracking-[-1.2px] text-white">
                  It wasn&apos;t built to start another chess academy...{" "}
                  <em
                    className="bg-[linear-gradient(98.75deg,#ff8633_5%,#ff6800_96%)] bg-clip-text not-italic italic tracking-[-0.8px] text-transparent"
                    style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                  >
                    But it built for
                  </em>
                </h2>
              </Reveal>

              <Reveal delay={0.1} className="relative">
                <div className="relative h-[412px] w-[732px] overflow-hidden rounded-[24px] bg-white">
                  <img
                    src="/assets/solution/dashboard.png"
                    alt="ChessCurve dashboard"
                    className="absolute left-1/2 top-0 h-[489px] w-[733px] max-w-none -translate-x-1/2 object-cover"
                  />
                  <div className="absolute inset-0 bg-black/20" />
                  <button
                    type="button"
                    aria-label="Play a message from Champion"
                    className="absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[120px] border border-white/[0.12] shadow-[0px_24px_14px_rgba(0,0,0,0.05),0px_11px_11px_rgba(0,0,0,0.09),0px_3px_6px_rgba(0,0,0,0.1)] transition-transform hover:scale-105"
                    style={{ backgroundImage: "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)" }}
                  >
                    <img src="/assets/solution/play.svg" alt="" className="size-6" />
                  </button>
                </div>

                <img
                  src="/assets/solution/arrow.svg"
                  alt=""
                  aria-hidden
                  className="pointer-events-none absolute right-[-120px] top-1/2 hidden w-[108px] -translate-y-1/2 -scale-y-100 lg:block"
                  style={{ transform: "translateY(-50%) scaleY(-1) rotate(-157.34deg)" }}
                />
                <p className="pointer-events-none absolute right-[-30px] top-[calc(50%+61px)] hidden w-[204px] -translate-y-1/2 translate-x-full -rotate-2 font-hand text-[24px] font-medium leading-[1.2] text-[#bf7aff] lg:block">
                  A message from Champion
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
