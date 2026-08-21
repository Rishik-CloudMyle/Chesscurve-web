import Reveal from "@/lib/Reveal";
import { Container } from "../ui";

export default function Solution() {
  return (
    <section className="relative overflow-hidden bg-navy py-[120px] text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage: "url(/assets/solution/pattern-tile-a.svg), url(/assets/solution/pattern-tile-b.svg)",
          backgroundRepeat: "repeat",
          backgroundSize: "1169.94px 78.061px",
          backgroundPosition: "0 0, 77.5px 0",
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[371px]"
        style={{ background: "linear-gradient(to bottom, transparent, #00063d 43%)" }}
      />

      <Container className="relative flex flex-col items-center gap-12 px-16 text-center">
        <div className="flex max-w-[732px] flex-col items-center gap-5">
          <Reveal className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/10 py-1.5 pl-4 pr-1.5">
            <span className="text-[15px] text-white">For that we built</span>
            <span
              className="inline-flex items-center gap-0.5 rounded-full border border-white/[0.12] py-0.5 pl-1 pr-2 shadow-[0_0_0_1px_#ff6800]"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(255,255,255,0.2), rgba(255,255,255,0)), linear-gradient(90deg, #ff6800, #ff6800)",
              }}
            >
              <span className="relative inline-block h-5 w-5">
                <img
                  src="/assets/solution/logo-mark-1.svg"
                  alt=""
                  className="absolute"
                  style={{ left: "4.6px", top: "4.3px", width: "10.4px", height: "14.2px" }}
                />
                <img
                  src="/assets/solution/logo-mark-2.svg"
                  alt=""
                  className="absolute"
                  style={{ left: "5.5px", top: "1.5px", width: "7.6px", height: "4.7px" }}
                />
              </span>
              <span className="text-[15px] font-medium tracking-[-0.15px] text-white">Chesscurve</span>
            </span>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="balance text-center text-[clamp(26px,4vw,40px)] font-medium leading-[1.3] tracking-[-1.2px] text-white">
              It wasn&apos;t built to start another chess academy...{" "}
              <em
                className="bg-clip-text not-italic font-serif italic text-transparent"
                style={{ backgroundImage: "linear-gradient(99deg, #ff8633 5.3%, #ff6800 96.3%)" }}
              >
                But it built for you.
              </em>
            </h2>
          </Reveal>
        </div>

        <Reveal delay={0.16} className="relative">
          <div className="relative h-[412px] w-full max-w-[732px] overflow-hidden rounded-3xl bg-white">
            <img
              src="/assets/solution/dashboard-mockup.png"
              alt="ChessCurve dashboard"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50" />
            <button
              aria-label="Play a message from Champion"
              className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/[0.12] shadow-2xl transition-transform hover:scale-105"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, rgba(255,255,255,0.2), rgba(255,255,255,0)), linear-gradient(90deg, #ff6800, #ff6800)",
              }}
            >
              <img src="/assets/solution/play-icon.svg" alt="" className="h-6 w-6" />
            </button>
          </div>

          <img
            src="/assets/solution/arrow-doodle.svg"
            alt=""
            className="pointer-events-none absolute -right-24 top-[38%] hidden w-[108px] -rotate-[157deg] scale-y-[-1] opacity-90 sm:block"
          />
          <p
            className="pointer-events-none absolute -right-6 top-[58%] hidden w-[204px] -rotate-2 translate-x-full font-serif text-2xl italic leading-[1.2] text-[#bf7aff] sm:block"
          >
            A message from Champion
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
