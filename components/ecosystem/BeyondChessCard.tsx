const TOTAL_TICKS = 24;
const FILLED_TICKS = 17; // ~56/80 of the arc

const FIELDS = [
  { label: "Used", value: 56 },
  { label: "Remaining", value: 24 },
  { label: "Used", value: 14 },
];

function GaugeArc() {
  const radius = 70;
  const cx = 90;
  const cy = 90;
  const startAngle = -180;
  const endAngle = 0;
  const ticks = Array.from({ length: TOTAL_TICKS }, (_, i) => {
    const angle = startAngle + ((endAngle - startAngle) * i) / (TOTAL_TICKS - 1);
    const rad = (angle * Math.PI) / 180;
    const x1 = cx + (radius - 10) * Math.cos(rad);
    const y1 = cy + (radius - 10) * Math.sin(rad);
    const x2 = cx + radius * Math.cos(rad);
    const y2 = cy + radius * Math.sin(rad);
    return { x1, y1, x2, y2, filled: i < FILLED_TICKS };
  });

  return (
    <svg width="180" height="100" viewBox="0 0 180 100" className="overflow-visible">
      {ticks.map((t, i) => (
        <line
          key={i}
          x1={t.x1}
          y1={t.y1}
          x2={t.x2}
          y2={t.y2}
          strokeWidth={5}
          strokeLinecap="round"
          className="transition-all duration-200 hover:stroke-[7]"
          stroke={t.filled ? "url(#gaugeGrad)" : "#eee"}
        />
      ))}
      <defs>
        <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#c084fc" />
          <stop offset="100%" stopColor="#6a0fbc" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function BeyondChessCard() {
  return (
    <div className="relative flex h-[314px] items-center justify-center overflow-hidden bg-white">
      <img
        src="/assets/ecosystem/cards/blobs/beyondchess-blob.svg"
        alt=""
        className="pointer-events-none absolute -right-10 -top-6 h-52 w-52 transition-transform duration-500 group-hover:scale-110"
      />
      <div className="relative w-[260px] rounded-2xl border border-line bg-white p-4 shadow-lg">
        <p className="text-sm font-medium text-navy">Credits Consumed</p>
        <div className="relative mt-2 flex flex-col items-center">
          <GaugeArc />
          <div className="absolute top-[52px] flex flex-col items-center">
            <p className="text-2xl font-bold text-ink">56</p>
            <p className="text-xs text-ink-soft">Credits Consumed</p>
          </div>
        </div>
        <div className="mt-3 flex gap-2">
          {FIELDS.map((f, i) => (
            <div key={i} className="flex flex-1 flex-col items-center gap-0.5 rounded-lg bg-paper-muted py-2">
              <p className="text-[9px] text-ink-faint">{f.label}</p>
              <p className="text-xs font-semibold text-navy">{f.value}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-white" />
    </div>
  );
}
