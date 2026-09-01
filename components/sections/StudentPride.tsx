"use client";

import Reveal from "@/lib/Reveal";


/* Figma "Struggle Section" / student pride (node 984:12062), 1512 × 684.
   A #00063d inset panel with a faint dark chessboard, a 48px headline, and a
   horizontal carousel of white student-achievement cards. */

const DARK_CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='156' height='156'%3E%3Crect x='78' width='78' height='78' fill='%230e1547'/%3E%3Crect y='78' width='78' height='78' fill='%230e1547'/%3E%3C/svg%3E\")";

const STUDENTS = [
  {
    name: "Arjun Mehta",
    age: 10,
    win: "Winner of the State Elementary Chess Championship 2024",
    photo: "/assets/student-pride/student-1.png",
    iconBg: "linear-gradient(92deg,#ff8633 5%,#ff6800 96%)",
  },
  {
    name: "Rohani Singh",
    age: 20,
    win: "Champion of the National Junior Chess Tournament 2024",
    photo: "/assets/student-pride/student-2.png",
    iconBg: "linear-gradient(102deg,#9c33ff 7%,#6900cc 88%)",
  },
  {
    name: "Arjun Mehta",
    age: 20,
    win: "Winner of the State Elementary Chess Championship 2024",
    photo: "/assets/student-pride/student-3.png",
    iconBg: "linear-gradient(92deg,#ff8633 5%,#ff6800 96%)",
  },
];

export default function StudentPride() {
  const scrollByCard = (dir: 1 | -1) => {
    const el = document.getElementById("student-pride-track");
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="relative bg-[#fcfcfc]">
      <div className="relative mx-auto w-full max-w-[1328px] px-6">
        <div className="p-4">
          <div className="relative overflow-hidden bg-[#00063d] px-4 pb-4 pt-16 text-white">
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                backgroundColor: "#00063d",
                backgroundImage: `linear-gradient(180deg, rgba(0,6,61,0) 0%, #00063d 46%, #00063d 100%), ${DARK_CHESS}`,
                backgroundSize: "auto, 156px 156px",
              }}
            />

            <div className="relative flex flex-col items-center gap-14">
              <Reveal className="flex w-full max-w-[572px] flex-col items-center gap-5 px-10 text-center">
                <span className="inline-flex items-center gap-2.5 rounded-[120px] border border-[#e5e5e5]/10 bg-white/10 py-1.5 pl-1.5 pr-4 drop-shadow-[0px_2px_2px_rgba(0,0,0,0.05)]">
                  <img src="/assets/student-pride/graduation-cap.png" alt="" className="size-6 object-contain" />
                  <span className="text-[15px] leading-5 text-white">Victory</span>
                </span>
                <h2 className="flex flex-col whitespace-nowrap text-[48px] leading-[1.1]">
                  <span className="font-medium tracking-[-1.44px] text-white">Our students</span>
                  <span
                    className="bg-[linear-gradient(108deg,#ff8633_5%,#ff6800_96%)] bg-clip-text italic tracking-[-0.96px] text-transparent"
                    style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                  >
                    Our Pride
                  </span>
                </h2>
              </Reveal>

              <div className="w-full border-y border-white/10">
                <div
                  id="student-pride-track"
                  className="flex snap-x snap-mandatory gap-6 overflow-x-auto py-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {STUDENTS.map((s, i) => (
                    <div
                      key={`${s.name}-${i}`}
                      data-card
                      className="flex w-[300px] shrink-0 snap-start items-start gap-0 rounded-[16px] border border-[#e5e6ec] bg-white p-1 text-left sm:w-[420px] md:w-[540px]"
                    >
                      <div
                        className="h-[248px] w-[150px] shrink-0 overflow-hidden rounded-[12px] md:w-[190px]"
                        style={{ backgroundColor: "#ffe0cc" }}
                      >
                        <img src={s.photo} alt={s.name} className="h-full w-full object-cover" />
                      </div>
                      <div className="relative flex flex-1 flex-col gap-5 p-4">
                        <div className="flex flex-col items-start gap-4">
                          <div
                            className="flex size-12 items-center justify-center overflow-hidden rounded-[10px] border-[1.2px] border-[#00063d] shadow-[0px_2.4px_0px_0px_#00063d]"
                            style={{ backgroundImage: s.iconBg }}
                          >
                            <img src="/assets/student-pride/trophy-icon.svg" alt="" className="size-6" />
                          </div>
                          <div className="flex flex-col gap-0.5">
                            <p className="text-[18px] font-semibold leading-7 tracking-[-0.54px] text-[#00063d]">
                              {s.name}
                            </p>
                            <p className="text-[14px] leading-5 tracking-[-0.14px] text-[#4d5177]">
                              Age {s.age}
                            </p>
                          </div>
                          <div className="absolute right-0 top-0 flex items-center gap-1.5 rounded-[8px] border border-[#e5e5e5] bg-white py-1 pl-1 pr-1.5 drop-shadow-[0px_3px_1.5px_rgba(0,0,0,0.04)]">
                            <img
                              src="/assets/student-pride/flag-india.svg"
                              alt=""
                              className="h-[18px] w-6 rounded-[2px]"
                            />
                            <span className="text-[12px] font-medium leading-4 tracking-[-0.12px] text-[#4d5177]">
                              INDIA
                            </span>
                          </div>
                        </div>
                        <div className="h-px w-full bg-[#e5e5e5]" />
                        <p className="text-[18px] leading-7 tracking-[-0.18px] text-[#00063d]">
                          {s.win}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-center gap-3">
                <button
                  type="button"
                  aria-label="Previous student"
                  onClick={() => scrollByCard(-1)}
                  className="flex items-center justify-center rounded-[10px] border border-white/10 bg-white/10 p-3 shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-colors hover:bg-white/20"
                >
                  <img src="/assets/student-pride/arrow-right.svg" alt="" className="size-6 rotate-180 invert" />
                </button>
                <button
                  type="button"
                  aria-label="Next student"
                  onClick={() => scrollByCard(1)}
                  className="flex items-center justify-center rounded-[10px] border border-white/10 bg-white/10 p-3 shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-colors hover:bg-white/20"
                >
                  <img src="/assets/student-pride/arrow-right.svg" alt="" className="size-6 invert" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
