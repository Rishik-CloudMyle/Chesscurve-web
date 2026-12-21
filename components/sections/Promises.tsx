import type { CSSProperties, ReactNode } from "react";
import PageGrid from "../PageGrid";
import Reveal from "@/lib/Reveal";

/* "12 Promises — Without Compromise": More Than Classes. A complete Chess
   Ecosystem. A bento grid of feature cards on a chessboard-framed panel —
   2 wide cards, then two rows of 3 on desktop; 2 columns on tablet; one
   column on phones. Every card visual is built in markup from the site's
   own assets (corner blobs, Cheeku, coach photos, language monuments), so
   it stays crisp at any size. */

const SERIF: CSSProperties = { fontFamily: "var(--font-dm-serif), Georgia, serif" };
const SHEEN_PURPLE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)";
const CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Crect x='60' width='60' height='60' fill='%23f3f3f3'/%3E%3Crect y='60' width='60' height='60' fill='%23f3f3f3'/%3E%3C/svg%3E\")";
const FILES = ["A", "B", "C", "D", "E", "F", "G", "H"];
const A = "/assets";

/* ---------- shared bits ---------- */

/** a corner blob from the site's pastel card art, placed in one corner */
function Blob({ src, corner, w = 150 }: { src: string; corner: "tl" | "tr"; w?: number }) {
  return (
    <img
      decoding="async"
      src={src}
      alt=""
      aria-hidden
      className="pointer-events-none absolute top-0 max-w-none"
      style={{
        width: w,
        ...(corner === "tl" ? { left: 0, transform: "scaleX(-1)" } : { right: 0 }),
      }}
    />
  );
}

function Panel({ className = "", children, style }: { className?: string; children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      className={`relative rounded-[12px] border border-[#ececec] bg-white shadow-[0px_12px_28px_-10px_rgba(0,0,0,0.14),0px_2px_6px_rgba(0,0,0,0.04)] ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}

/* ---------- card visuals ---------- */

function VisualAI() {
  return (
    <>
      <Blob src={`${A}/why/coach-art-6.webp`} corner="tl" w={170} />
      <div className="relative flex h-full items-center justify-center pr-16 sm:pr-24">
        <Panel className="w-[290px] overflow-hidden">
          <div className="flex items-center gap-2 bg-[#9c33ff] px-3 py-1.5 text-[9px] font-medium text-white">
            <span className="flex size-4 items-center justify-center rounded-full bg-white/25">✦</span>
            Powered by Chess Curve AI
          </div>
          <div className="space-y-2.5 p-3">
            <div className="w-fit rounded-[10px] rounded-tl-[3px] bg-[#f4ecff] px-3 py-2 text-[11px] font-medium text-[#2b1d45]">
              Hello! 👋 How can I help you today?
            </div>
            <div className="rounded-[8px] border-[1.5px] border-[#c9a2ff] px-3 py-2 text-[10px] text-[#9a9a9a]">
              Type your message...
            </div>
            <div className="flex items-center justify-between text-[9px] text-[#6b6b6b]">
              <span className="flex items-center gap-2">
                <span>📎</span>
                <span className="rounded-full bg-[#f4f4f4] px-2 py-0.5 font-medium text-[#3a3a3a]">ChessCurve AI ▾</span>
              </span>
              <span className="flex size-5 items-center justify-center rounded-[6px] bg-[#9c33ff] text-[10px] text-white">➤</span>
            </div>
          </div>
        </Panel>
      </div>
      <img
        decoding="async"
        src={`${A}/bot/bot-mascot.webp`}
        alt=""
        aria-hidden
        className="pointer-events-none absolute right-1 top-1 w-[96px] sm:right-6 sm:top-3 sm:w-[150px]"
      />
    </>
  );
}

const STATS = [
  { icon: "🧩", label: "Puzzles Solved", value: "2,348" },
  { icon: "♟️", label: "Games Played", value: "2,148" },
  { icon: "🏆", label: "Current Rating", value: "2,632" },
  { icon: "🎯", label: "Accuracy", value: "91%" },
  { icon: "🔥", label: "Best Streak", value: "24" },
  { icon: "⭐", label: "Achievements", value: "182" },
];

function VisualPlatform() {
  return (
    <>
      <Blob src={`${A}/why/coach-art-5.webp`} corner="tl" w={170} />
      <div className="relative flex h-full items-center justify-center gap-3 px-4">
        <Panel className="hidden w-[118px] shrink-0 p-2.5 min-[420px]:block">
          <div className="h-[92px] overflow-hidden rounded-[8px] bg-[#f1ebe4]">
            <img decoding="async" src={`${A}/why/hero-photo2.webp`} alt="" aria-hidden className="h-full w-full object-cover object-[60%_30%]" />
          </div>
          <div className="mt-2 text-[10px] font-semibold text-[#0b0b0b]">Aarav Patel</div>
          <div className="text-[8px] text-[#ff6800]">Semester 3 · Student</div>
        </Panel>
        <Panel className="w-[300px] p-2.5">
          <div className="mb-2 flex gap-1 overflow-hidden text-[8px] font-medium text-[#6b6b6b]">
            {["Overview", "Students", "Tournament", "Puzzle", "Rating", "Achievements"].map((t, i) => (
              <span key={t} className={`shrink-0 rounded-[5px] px-1.5 py-0.5 ${i === 0 ? "bg-[#ff6800] text-white" : "bg-[#f5f5f5]"}`}>
                {t}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {STATS.map((s) => (
              <div key={s.label} className="rounded-[7px] border border-[#f0f0f0] p-1.5 text-center">
                <div className="text-[13px] leading-none">{s.icon}</div>
                <div className="mt-1 truncate text-[7px] text-[#8a8a8a]">{s.label}</div>
                <div className="text-[11px] font-semibold text-[#0b0b0b]">{s.value}</div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}

function VisualGraduation() {
  const pct = 68;
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <>
      <Blob src={`${A}/why/coach-art-3.webp`} corner="tl" w={150} />
      <div className="relative flex h-full items-center justify-center pr-10">
        <Panel className="w-[250px] p-3">
          <div className="text-[9px] font-semibold uppercase tracking-[0.5px] text-[#6b6b6b]">Semester Journey</div>
          <div className="mt-1.5 flex gap-1 text-[8px] font-medium">
            {[1, 2, 3, 4].map((n) => (
              <span key={n} className={`whitespace-nowrap rounded-[5px] px-1 py-0.5 ${n === 1 ? "bg-[#22a06b] text-white" : "bg-[#f3f3f3] text-[#6b6b6b]"}`}>
                Semester {n}
              </span>
            ))}
          </div>
          <div className="mt-2.5 flex items-center gap-3">
            <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden>
              <circle cx="32" cy="32" r={r} fill="none" stroke="#e8f5ee" strokeWidth="7" />
              <circle
                cx="32"
                cy="32"
                r={r}
                fill="none"
                stroke="#22a06b"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={`${(c * pct) / 100} ${c}`}
                transform="rotate(-90 32 32)"
              />
              <text x="32" y="36" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0b0b0b">
                {pct}%
              </text>
            </svg>
            <div className="space-y-1 text-[8px] text-[#6b6b6b]">
              <div>
                <span className="block text-[9px] font-semibold text-[#0b0b0b]">Semester 1</span>Beginner
              </div>
              <div>Chapters <b className="text-[#0b0b0b]">16/24</b></div>
              <div>Mid exams <b className="text-[#0b0b0b]">2/3</b></div>
            </div>
          </div>
        </Panel>
      </div>
      <img
        decoding="async"
        src={`${A}/program/cheeku-graduate.png`}
        alt=""
        aria-hidden
        className="pointer-events-none absolute bottom-1 right-2 w-[96px]"
      />
    </>
  );
}

function VisualCoaches() {
  return (
    <>
      <Blob src={`${A}/why/coach-art-1.webp`} corner="tl" w={150} />
      <div className="relative flex h-full items-center justify-center">
        <Panel className="w-[250px] p-3">
          <div className="text-[9px] font-semibold uppercase tracking-[0.5px] text-[#6b6b6b]">Expert Coaches</div>
          <div className="mt-2 flex items-start gap-2.5">
            {[
              { src: `${A}/hero/founder-abhijit-gupta-2026.webp`, name: "GM Abhijit Gupta", offset: "" },
              { src: `${A}/hero/founder-vishal-sareen.png`, name: "Vishal Sareen", offset: "mt-5" },
            ].map((p) => (
              <div key={p.name} className={`flex-1 ${p.offset}`}>
                <div className="h-[92px] overflow-hidden rounded-[8px] bg-[#f4f4f4]">
                  <img decoding="async" src={p.src} alt="" aria-hidden className="h-full w-full object-cover object-top" />
                </div>
                <div className="mt-1 truncate text-[8px] font-semibold text-[#0b0b0b]">{p.name}</div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}

const LANGS = ["english", "telugu", "hindi", "tamil", "kannada", "malayalam"];

function VisualLanguage() {
  return (
    <>
      <Blob src={`${A}/technology/smart-art-2.png`} corner="tr" w={120} />
      <div className="relative flex h-full items-center justify-center">
        <Panel className="w-[250px] p-3">
          <div className="text-[9px] font-semibold uppercase tracking-[0.5px] text-[#6b6b6b]">Choose your preferred language</div>
          <div className="mt-2 grid grid-cols-3 gap-1.5">
            {LANGS.map((l, i) => (
              <div
                key={l}
                className={`flex flex-col items-center rounded-[7px] border p-1 ${i === 0 ? "border-[#9c33ff] bg-[#faf5ff]" : "border-[#efefef]"}`}
              >
                <img decoding="async" src={`${A}/why/lang-${l}.webp`} alt="" aria-hidden className="h-[38px] w-auto object-contain" />
                <span className="mt-0.5 text-[8px] font-medium capitalize text-[#3a3a3a]">{l}</span>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}

function VisualBeyond() {
  const ticks = 26;
  const filled = 15;
  return (
    <>
      <Blob src={`${A}/technology/smart-art-4.png`} corner="tr" w={130} />
      <div className="relative flex h-full items-center justify-center">
        <Panel className="w-[250px] p-3">
          <div className="text-[9px] font-semibold uppercase tracking-[0.5px] text-[#6b6b6b]">Credits Consumed</div>
          <svg viewBox="0 0 200 108" className="mx-auto mt-1 block w-[180px]" aria-hidden>
            {Array.from({ length: ticks }).map((_, i) => {
              const a = Math.PI - (i / (ticks - 1)) * Math.PI;
              const x1 = 100 + Math.cos(a) * 72;
              const y1 = 100 - Math.sin(a) * 72;
              const x2 = 100 + Math.cos(a) * 92;
              const y2 = 100 - Math.sin(a) * 92;
              return (
                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={i < filled ? "#9c33ff" : "#ece3fb"} strokeWidth="6" strokeLinecap="round" />
              );
            })}
            <text x="100" y="88" textAnchor="middle" fontSize="26" fontWeight="700" fill="#0b0b0b">56</text>
            <text x="100" y="103" textAnchor="middle" fontSize="9" fill="#8a8a8a">Credits Consumed</text>
          </svg>
          <div className="mt-1 grid grid-cols-3 text-center text-[8px] text-[#8a8a8a]">
            <div><b className="block text-[10px] text-[#0b0b0b]">12</b>Masterclass</div>
            <div><b className="block text-[10px] text-[#0b0b0b]">8</b>Psychology</div>
            <div><b className="block text-[10px] text-[#0b0b0b]">6</b>Workshops</div>
          </div>
        </Panel>
      </div>
    </>
  );
}

function VisualParent() {
  const pts = [52, 58, 55, 66, 72, 70, 82, 78];
  const W = 220;
  const H = 90;
  const xy = pts.map((v, i) => [10 + (i * (W - 20)) / (pts.length - 1), H - ((v - 40) / 50) * (H - 10)]);
  const line = xy.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${line} L${xy[xy.length - 1][0]},${H} L${xy[0][0]},${H} Z`;
  return (
    <div className="relative flex h-full items-center justify-center">
      <Panel className="w-[260px] p-3">
        <div className="text-[9px] font-semibold uppercase tracking-[0.5px] text-[#6b6b6b]">Overall Learning Score Trend</div>
        <svg viewBox={`0 0 ${W} ${H + 14}`} className="mt-2 block w-full" aria-hidden>
          <defs>
            <linearGradient id="pp-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7b8cff" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#7b8cff" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1="0" x2={W} y1={10 + i * 26} y2={10 + i * 26} stroke="#f0f0f0" strokeWidth="1" />
          ))}
          <path d={area} fill="url(#pp-fill)" />
          <path d={line} fill="none" stroke="#5b6cff" strokeWidth="2" strokeLinejoin="round" />
          {xy.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.6" fill="#fff" stroke="#5b6cff" strokeWidth="1.6" />
          ))}
          <g transform={`translate(${xy[6][0] - 60},${xy[6][1] - 11})`}>
            <rect width="52" height="22" rx="5" fill="#fff" stroke="#e6e6e6" />
            <text x="26" y="9" textAnchor="middle" fontSize="6.5" fill="#8a8a8a">Phase 3</text>
            <text x="26" y="18" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0b0b0b">82%</text>
          </g>
          {["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"].map((m, i) => (
            <text key={m} x={xy[i][0]} y={H + 12} textAnchor="middle" fontSize="6.5" fill="#9a9a9a">{m}</text>
          ))}
        </svg>
      </Panel>
    </div>
  );
}

function VisualLive() {
  return (
    <div className="flex h-full flex-col">
      <div className="relative min-h-0 flex-1 overflow-hidden rounded-[10px] bg-[#e9e4dc]">
        <img
          decoding="async"
          src={`${A}/hero/founder-abhijit-gupta-2026.webp`}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover object-[50%_18%]"
        />
        <div className="absolute bottom-2 right-2 h-[38%] w-[34%] overflow-hidden rounded-[8px] border-2 border-white shadow-md">
          <img decoding="async" src={`${A}/why/hero-photo2.webp`} alt="" aria-hidden className="h-full w-full object-cover" />
        </div>
        <span className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[9px] font-medium text-white">
          <span className="size-1.5 rounded-full bg-[#ff3b3b]" /> Live class
        </span>
      </div>
      <div className="mt-2 flex items-center justify-between rounded-[8px] border border-[#efefef] bg-white px-2.5 py-1.5 text-[8px] text-[#8a8a8a]">
        <span className="flex items-center gap-1 font-semibold text-[#0b0b0b]">
          <span className="size-2 rounded-full bg-[#9c33ff]" /> Rohit
        </span>
        {[
          ["Moves", "34"],
          ["Accuracy", "91%"],
          ["Rating", "1450"],
          ["Streak", "6"],
        ].map(([k, v]) => (
          <span key={k} className="text-center">
            <b className="block text-[10px] text-[#0b0b0b]">{v}</b>
            {k}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- grid ---------- */

type Item = { title?: string; body?: string; visual: ReactNode; span: string; bare?: boolean };

const ITEMS: Item[] = [
  {
    title: "AI-Powered Learning",
    body: "Live doubt solving, AI progress reports, and Cheeku AI guiding every step.",
    visual: <VisualAI />,
    span: "lg:col-span-3",
  },
  {
    title: "One Advanced Platform",
    body: "Students, parents & coaches connected on one system.",
    visual: <VisualPlatform />,
    span: "lg:col-span-3",
  },
  {
    title: "Structured Graduation",
    body: "A semester-based curriculum from beginner to advanced.",
    visual: <VisualGraduation />,
    span: "lg:col-span-2",
  },
  {
    title: "FIDE Coaches",
    body: "Personalized mentorship from experienced FIDE-rated coaches.",
    visual: <VisualCoaches />,
    span: "lg:col-span-2",
  },
  {
    title: "Learn in Your Language",
    body: "English, Telugu, Hindi, Tamil, Kannada, Malayalam.",
    visual: <VisualLanguage />,
    span: "lg:col-span-2",
  },
  {
    title: "Beyond Chess",
    body: "Psychology, masterclasses, holistic development.",
    visual: <VisualBeyond />,
    span: "lg:col-span-2",
  },
  {
    title: "Parent Partnership",
    body: "Monthly Parent–Mentor meetings, progress reports, dedicated RM.",
    visual: <VisualParent />,
    span: "lg:col-span-2",
  },
  { visual: <VisualLive />, span: "lg:col-span-2", bare: true },
];

function PromiseCard({ item }: { item: Item }) {
  return (
    <div
      className={`flex flex-col rounded-[16px] border border-[#ececec] bg-white p-3 shadow-[0px_1px_2px_rgba(0,0,0,0.04)] ${item.span} ${
        item.bare ? "h-[300px] sm:h-auto" : ""
      }`}
    >
      {item.bare ? (
        item.visual
      ) : (
        <>
          <div className="relative h-[220px] overflow-hidden rounded-[12px] bg-[#f7f7f7]">{item.visual}</div>
          <div className="px-1.5 pb-1.5 pt-4">
            <h3 className="text-[17px] font-medium leading-6 tracking-[-0.3px] text-[#0b0b0b]">{item.title}</h3>
            <p className="mt-1 text-[14px] leading-5 text-[#6b6b6b]">{item.body}</p>
          </div>
        </>
      )}
    </div>
  );
}

export default function Promises() {
  return (
    <section id="promises" className="relative overflow-hidden bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <div className="relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] lg:px-6">
        <Reveal className="mx-auto flex max-w-[768px] flex-col items-center gap-4 px-2 pb-10 pt-12 text-center sm:pt-16">
          <span className="inline-flex items-center gap-2 rounded-[120px] border border-[#e6e6e6] bg-white py-1.5 pl-1.5 pr-4 drop-shadow-[0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
            <span
              className="inline-flex items-center rounded-[120px] border border-white/[0.12] px-2 py-0.5 text-[14px] font-medium leading-5 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#9c33ff]"
              style={{ backgroundImage: SHEEN_PURPLE }}
            >
              12 Promises
            </span>
            <span className="text-[14px] leading-5 text-[#0b0b0b]">Without Compromise</span>
          </span>
          <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-1px] text-[#0b0b0b] sm:text-[40px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.44px]">
            More Than Classes.
            <br />A complete{" "}
            <span
              className="-mr-[0.12em] inline-block bg-[linear-gradient(140deg,#ff8633_0%,#ff6800_100%)] bg-clip-text pr-[0.12em] italic text-transparent"
              style={SERIF}
            >
              Chess Ecosystem.
            </span>
          </h2>
          <p className="max-w-[460px] text-[16px] leading-6 text-[#535353] sm:text-[18px] sm:leading-7">
            Everything your child needs to learn, grow, compete, and succeed—all in one place.
          </p>
        </Reveal>

        {/* chessboard-framed panel with board coordinates (desktop) */}
        <div className="relative mb-12 sm:mb-16 lg:px-8 lg:py-8">
          <div className="pointer-events-none absolute inset-0 hidden lg:block" style={{ backgroundImage: CHESS }} aria-hidden />
          {(["top-1.5", "bottom-1.5"] as const).map((pos) => (
            <div key={pos} aria-hidden className={`pointer-events-none absolute inset-x-8 ${pos} hidden justify-around text-[11px] text-[#b5b5b5] lg:flex`}>
              {[...FILES, ...FILES].map((f, i) => (
                <span key={i}>{f}</span>
              ))}
            </div>
          ))}
          {(["left-2", "right-2"] as const).map((pos) => (
            <div key={pos} aria-hidden className={`pointer-events-none absolute inset-y-8 ${pos} hidden flex-col justify-around text-[11px] text-[#b5b5b5] lg:flex`}>
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <span key={n}>{n}</span>
              ))}
            </div>
          ))}
          <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
            {ITEMS.map((it) => (
              <PromiseCard key={it.title ?? "live"} item={it} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
