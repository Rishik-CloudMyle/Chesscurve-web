import Reveal from "@/lib/Reveal";

/* Figma "About us" / "Win Section" (node 5197:4254): a near-black panel —
   "Our Story" eyebrow + two-tone 48px headline + supporting line, then a
   two-column row (3 copy paragraphs / a two-photo collage with a grained
   pink blob peeking out behind it). The chessboard fades to solid #0b0b0b
   by about the middle of the panel, same technique as Vision/Mission. */

const CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.04'/%3E%3Crect y='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.04'/%3E%3C/svg%3E\")";

// same grain technique as the Programs section blobs — an HTML-level
// mix-blend-overlay layer clipped to the shape via a white alpha mask
const GRAIN =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E";

const PARAGRAPHS = [
  "What started with a vision to make chess education more structured has grown into a complete learning community where children can learn, practice, compete, and discover their potential at every stage of their journey.",
  "We wanted to create more than just chess classes. We wanted to create a place where students can learn from expert coaches, understand their progress, build confidence, and stay inspired to keep improving.",
  "Today, ChessCurve brings education, coaching, technology, assessment, community, and competition together in one connected learning ecosystem, giving every student a clear path to grow from their first move toward their chess ambitions.",
];

export default function OurStory() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0b] px-4 py-16 sm:px-8 sm:py-20 lg:px-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(to bottom, transparent 0%, transparent 20%, #0b0b0b 46%), ${CHESS}`,
          backgroundSize: "auto, 160px 160px",
        }}
      />

      <div className="relative mx-auto flex w-full max-w-[1200px] flex-col items-center gap-14">
        <Reveal className="flex max-w-[768px] flex-col items-center gap-5 px-2 text-center sm:px-10">
          <span
            className="rounded-[999px] border border-white px-3 py-1.5 text-[15px] font-medium leading-5 text-white shadow-[0px_49px_14px_rgba(0,0,0,0),0px_31px_13px_rgba(0,0,0,0.01),0px_18px_11px_rgba(0,0,0,0.03),0px_8px_8px_rgba(0,0,0,0.04),0px_2px_4px_rgba(0,0,0,0.05)]"
            style={{
              backgroundImage:
                "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)",
            }}
          >
            Our Story
          </span>
          <h2 className="flex flex-col text-[28px] font-medium leading-[1.2] text-white sm:text-[38px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.44px]">
            <span>A journey built around</span>
            <span
              className="bg-[linear-gradient(130deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
              style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
            >
              Every Child
            </span>
          </h2>
          <p className="max-w-[492px] text-[15px] leading-7 tracking-[-0.18px] sm:text-[18px] sm:leading-[28px]">
            <span className="text-white/60">ChessCurve began with a simple belief: </span>
            <span className="text-white">
              every child deserves a clear, meaningful, and inspiring journey in chess.
            </span>
          </p>
        </Reveal>

        <div className="grid w-full items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal className="flex flex-col gap-6 text-left">
            {PARAGRAPHS.map((p) => (
              <p key={p} className="max-w-[492px] text-[15px] leading-6 text-white sm:text-[16px]">
                {p}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mx-auto w-full max-w-[560px]">
          <div className="relative w-full" style={{ aspectRatio: "560 / 389" }}>
            <div
              className="pointer-events-none absolute"
              style={{ right: "8.2%", top: "12.3%", width: "26.4%", aspectRatio: "148.753 / 163.327" }}
            >
              <img
                src="/assets/about/story-blob.svg"
                alt=""
                aria-hidden
                className="size-full"
                style={{ transform: "rotate(-110.65deg)" }}
              />
              <div
                aria-hidden
                className="absolute inset-0 mix-blend-overlay opacity-60"
                style={{
                  transform: "rotate(-110.65deg)",
                  backgroundImage: `url("${GRAIN}")`,
                  backgroundSize: "120px 120px",
                  WebkitMaskImage: 'url("/assets/about/story-blob-mask.svg")',
                  maskImage: 'url("/assets/about/story-blob-mask.svg")',
                  WebkitMaskSize: "100% 100%",
                  maskSize: "100% 100%",
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                }}
              />
            </div>
            <div
              className="absolute overflow-hidden rounded-[20px] bg-white"
              style={{ left: 0, top: 0, width: "68.75%", height: "63.75%" }}
            >
              <img
                src="/assets/about/story-photo-1.png"
                alt="Two kids playing chess together"
                className="size-full object-cover"
              />
            </div>
            <div
              className="absolute overflow-hidden rounded-[20px] border-[8px] border-[#0b0b0b] bg-white"
              style={{ right: 0, bottom: 0, width: "57.7%", height: "53.5%" }}
            >
              <img
                src="/assets/about/story-photo-2.png"
                alt="A parent and a young student playing chess"
                className="size-full object-cover"
              />
            </div>
          </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
