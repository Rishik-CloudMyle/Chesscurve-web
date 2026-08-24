const ITEMS = [
  { label: "Online Class", icon: "/assets/marquee/online-class.svg" },
  { label: "AI Learning Platform", icon: "/assets/marquee/ai-learning.svg" },
  { label: "FIDE Coaches", icon: "/assets/marquee/fide-coaches.svg" },
  { label: "Semester Curriculum", icon: "/assets/marquee/semester-curriculum.svg" },
  { label: "Parent Dashboard", icon: "/assets/marquee/parent-dashboard.svg" },
  { label: "Tournament Pathway", icon: "/assets/marquee/tournament-pathway.svg" },
  { label: "Regional Languages", icon: "/assets/marquee/regional-languages.svg" },
  { label: "Live Classroom", icon: "/assets/marquee/chesscurve-foundation-1.svg" },
];

export default function MarqueeStrip({ dark = false }: { dark?: boolean }) {
  const loop = [...ITEMS, ...ITEMS];
  return (
    <div
      className={`overflow-hidden border-y py-6 ${
        dark ? "border-white/10 bg-navy" : "border-line/70 bg-paper-muted"
      }`}
    >
      <div className="marquee-track flex h-11 w-max items-center gap-10">
        {loop.map((item, i) => (
          <span
            key={i}
            className={`flex items-center gap-2 whitespace-nowrap text-xs font-semibold uppercase tracking-wide ${
              dark ? "text-white/70" : "text-navy/70"
            }`}
          >
            <img
              src={item.icon}
              alt=""
              className="h-5 w-5"
              style={dark ? { filter: "invert(1) brightness(2)" } : undefined}
            />
            {item.label}
          </span>
        ))}
      </div>
      <style>{`
        .marquee-track {
          animation: marquee 32s linear infinite;
        }
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track { animation: none; }
        }
      `}</style>
    </div>
  );
}
