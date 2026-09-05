import Reveal from "@/lib/Reveal";


/* Figma "About us" / "Foundation section" (node 5207:8460): a mint inset
   panel — "ChessCurve Foundation" eyebrow, two-tone headline, three stat
   blocks, and a full-width community illustration. */

const STATS = [
  { value: "2,340", label: "Trees planted", bg: "#2489db" },
  { value: "18,700", label: "Meals donated", bg: "#fb9c04" },
  { value: "412", label: "Children sponsored", bg: "#ec1380" },
];

export default function CSRImpact() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <div className="relative mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-6">
        <div className="p-4">
          <div className="flex flex-col items-center gap-10 overflow-hidden bg-[#dcf5e8] pt-16">
            <Reveal className="flex max-w-[768px] flex-col items-center gap-5 px-10 text-center">
              <span className="inline-flex items-center gap-2 rounded-[120px] border border-[#e6e6e6] bg-white py-1.5 pl-1.5 pr-4 drop-shadow-[0px_48px_6.5px_rgba(0,0,0,0),0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
                <img src="/assets/csr/graduation-cap.png" alt="" className="size-6 object-contain" />
                <span className="text-[15px] leading-5 text-[#0b0b0b]">ChessCurve Foundation</span>
              </span>

              <div className="flex flex-col items-center gap-4">
                <h2 className="flex flex-col whitespace-nowrap text-[48px] leading-[1.1] text-[#0b0b0b]">
                  <span className="font-medium tracking-[-1.44px]">Learning with</span>
                  <span className="italic tracking-[-0.96px] text-[#118a5b]" style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}>
                    Purpose.
                  </span>
                </h2>
                <p className="w-[622px] max-w-full text-[18px] leading-7 tracking-[-0.18px] text-[#4d5177]">
                  A portion of every fee goes toward real social impact. When you choose ChessCurve,
                  you&apos;re helping build a better future for many.
                </p>
              </div>
            </Reveal>

            <Reveal stagger className="flex flex-wrap items-center justify-center gap-6">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="flex w-[240px] flex-col items-center justify-center gap-2 overflow-hidden rounded-[16px] px-5 py-3 text-white shadow-[0px_3px_0px_4px_#00063d]"
                  style={{ backgroundColor: s.bg }}
                >
                  <p
                    className="text-[48px] leading-[54px] tracking-[-1.44px]"
                    style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                  >
                    {s.value}
                  </p>
                  <p className="text-[16px] leading-6 tracking-[-0.16px]">{s.label}</p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.15} className="w-full">
              <img
                src="/assets/csr/illustration.png"
                alt="ChessCurve Foundation kids celebrating together on a globe"
                className="w-full"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
