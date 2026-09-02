const GRID: (string | null)[] = [
  "/assets/ecosystem/cards/coach-arjun-mehta.webp",
  null,
  "/assets/ecosystem/cards/coach-nisha-verma.webp",
  null,
  "/assets/ecosystem/cards/coach-rohan-singh.webp",
  null,
];

export default function CoachesCard() {
  return (
    <div className="relative h-[314px] overflow-hidden bg-white">
      <div className="absolute -left-14 -top-24 h-64 w-72 rounded-[45%_55%_60%_40%/55%_45%_55%_45%] bg-orange transition-transform duration-500 group-hover:scale-110" />

      <div className="absolute inset-4 overflow-hidden rounded-2xl border border-line bg-white p-4 shadow-lg">
        <p className="text-[9px] font-medium uppercase tracking-wide text-ink-soft">Expert coaches</p>
        <div className="mt-3 grid grid-cols-3 gap-2.5">
          {GRID.map((photo, i) => (
            <div key={i} className="aspect-[3/4] overflow-hidden rounded-xl border border-line bg-white">
              {photo && (
                <img
                  src={photo}
                  alt=""
                  className={`h-full w-full object-cover object-top transition-all duration-300 hover:scale-105 ${
                    i === 0 ? "" : "grayscale hover:grayscale-0"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-b from-transparent to-white" />
    </div>
  );
}
