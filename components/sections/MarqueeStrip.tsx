import PageGrid from "../PageGrid";

// Figma "Slider section" (node 699:346), 1512 × 92. A marquee of segmented
// feature chips: alternating transparent (top+bottom rule) / #f5f5f5 (full
// border) cells, 14px Geist label + 20px colour icon.
const ITEMS = [
  { label: "Online Class", icon: "/assets/marquee/online-class.svg" },
  { label: "AI Learning Platform", icon: "/assets/marquee/ai-learning.svg" },
  { label: "FIDE Coaches", icon: "/assets/marquee/fide-coaches.svg" },
  { label: "Semester Curriculum", icon: "/assets/marquee/semester-curriculum.svg" },
  { label: "Parent Dashboard", icon: "/assets/marquee/parent-dashboard.svg" },
  { label: "Tournament Pathway", icon: "/assets/marquee/tournament-pathway.svg" },
  { label: "Regional Languages", icon: "/assets/marquee/regional-languages.svg" },
  { label: "ChessCurve Foundation", icon: "/assets/marquee/chesscurve-foundation-1.svg" },
];

export default function MarqueeStrip({ dark = false }: { dark?: boolean }) {
  const loop = [...ITEMS, ...ITEMS, ...ITEMS];
  return (
    <section className={`relative py-6 ${dark ? "bg-[#00063d]" : "bg-[#fcfcfc]"}`}>
      {!dark && <PageGrid chessboard={false} bottomRule mobileGutter />}

      {/* the padding sits outside the clipping box so the chips are cut exactly
         on the column rails, not 24px beyond them */}
      <div className="relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] lg:px-6">
      <div
        className="overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0, #000 80px, #000 calc(100% - 80px), transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0, #000 80px, #000 calc(100% - 80px), transparent 100%)",
        }}
      >
        <div className="marquee-track flex w-max items-stretch">
          {loop.map((it, i) => (
            <span
              key={i}
              className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap px-4 py-3 text-[14px] leading-5 tracking-[-0.14px] ${
                dark
                  ? `text-white ${i % 2 === 0 ? "border-y border-white/10" : "border border-white/10 bg-white/[0.04]"}`
                  : `text-[#0b0b0b] ${i % 2 === 0 ? "border-y border-[#e6e6e6]" : "border border-[#e6e6e6] bg-[#f5f5f5]"}`
              }`}
            >
              <img decoding="async"
                src={it.icon}
                alt=""
                className="h-5 w-5 object-contain"
                style={dark ? { filter: "brightness(0) invert(1)" } : undefined}
              />
              {it.label}
            </span>
          ))}
        </div>
      </div>
      </div>

      <style>{`
        .marquee-track { animation: cc-marquee 44s linear infinite; will-change: transform; backface-visibility: hidden; }
        @keyframes cc-marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-33.333%); }
        }
        @media (prefers-reduced-motion: reduce) { .marquee-track { animation: none; } }
      `}</style>
    </section>
  );
}
