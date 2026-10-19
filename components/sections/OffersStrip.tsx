import PageGrid from "../PageGrid";

/* Figma "Slider section" (node 891:3914), 1512 × 92. An auto-scrolling
   carousel of guarantee chips: alternating transparent (top+bottom rule) /
   #f5f5f5 (full border) cells, 20px icon + 14px Geist label. */
const ITEMS = [
  { label: "100% Risk free", icon: "/assets/offers/risk-free.svg" },
  { label: "First 2 sessions free", icon: "/assets/offers/demo-free.svg" },
  { label: "14-days money back guarantee", icon: "/assets/offers/money-back.svg" },
  { label: "Holiday pause up to 3 months", icon: "/assets/offers/holiday-pause.svg" },
  { label: "No hidden charges", icon: "/assets/offers/no-hidden.svg" },
];

export default function OffersStrip() {
  const loop = [...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS];
  return (
    <section className="relative bg-[#fcfcfc] py-6">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <div
        className="relative mx-auto w-full max-w-[1328px] overflow-hidden px-2 lg:w-[87.8%] lg:px-6"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0, #000 80px, #000 calc(100% - 80px), transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0, #000 80px, #000 calc(100% - 80px), transparent 100%)",
        }}
      >
        <div className="cc-offers flex w-max items-stretch">
          {loop.map((it, i) => (
            <span
              key={i}
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap px-4 py-3 text-center text-[14px] leading-5 tracking-[-0.14px] text-[#00063d] ${
                i % 2 === 0
                  ? "border-y border-[#e6e6e6]"
                  : "border border-[#e6e6e6] bg-[#f5f5f5]"
              }`}
            >
              <img decoding="async" src={it.icon} alt="" className="h-5 w-5 object-contain" />
              {it.label}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        .cc-offers { animation: cc-offers-scroll 40s linear infinite; }
        @keyframes cc-offers-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .cc-offers:hover { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .cc-offers { animation: none; } }
      `}</style>
    </section>
  );
}
