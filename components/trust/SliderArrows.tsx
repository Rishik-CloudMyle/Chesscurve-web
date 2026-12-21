/** Prev / next square buttons under a slider — light or dark theme. */
export default function SliderArrows({
  canPrev,
  canNext,
  prev,
  next,
  dark = false,
  label,
}: {
  canPrev: boolean;
  canNext: boolean;
  prev: () => void;
  next: () => void;
  dark?: boolean;
  label: string;
}) {
  const base = dark
    ? "border-[#3a3a3a] bg-[#1c1c1c] text-white hover:bg-[#262626]"
    : "border-[#e2e2e2] bg-white text-[#0b0b0b] hover:bg-[#f7f7f7]";
  const btn = `flex size-10 items-center justify-center rounded-[10px] border shadow-[0px_1px_2px_rgba(0,0,0,0.12)] transition-[background-color,opacity] disabled:cursor-default disabled:opacity-40 ${base}`;
  const icon = (d: string) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
  return (
    <div className="flex items-center justify-center gap-3">
      <button type="button" className={btn} onClick={prev} disabled={!canPrev} aria-label={`Previous ${label}`}>
        {icon("M15 18l-6-6 6-6")}
      </button>
      <button type="button" className={btn} onClick={next} disabled={!canNext} aria-label={`Next ${label}`}>
        {icon("M9 18l6-6-6-6")}
      </button>
    </div>
  );
}
