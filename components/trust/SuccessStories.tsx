import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import Reveal from "@/lib/Reveal";

/* "Trusted by Parents. Loved by Students." — one featured parent testimonial.
   Quote, name and photo are PLACEHOLDERS from the client's mock-up until the
   real story (and its video) arrives; "Watch" is a label for now. */

const SERIF = { fontFamily: "var(--font-dm-serif), Georgia, serif" } as const;
const ORANGE_SERIF =
  "-mr-[0.12em] inline-block bg-[linear-gradient(140deg,#ff8633_0%,#ff6800_100%)] bg-clip-text pr-[0.12em] italic text-transparent";

export default function SuccessStories() {
  return (
    <section id="success-stories" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <div className="relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] lg:px-6">
        <Reveal className="mx-auto flex max-w-[640px] flex-col items-center gap-4 px-2 pb-10 pt-12 text-center sm:pb-12 sm:pt-16">
          <SectionEyebrow tone="pink">Success Stories</SectionEyebrow>
          <h2 className="text-[32px] font-medium leading-[1.15] tracking-[-1px] text-[#0b0b0b] sm:text-[40px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.44px]">
            Trusted by{" "}
            <span className={ORANGE_SERIF} style={SERIF}>
              Parents.
            </span>
            <br />
            Loved by{" "}
            <span className={ORANGE_SERIF} style={SERIF}>
              Students.
            </span>
          </h2>
          <p className="max-w-[400px] text-[16px] leading-6 text-[#535353]">
            <span className="text-[#9c33ff]">98% parent satisfaction.</span> Every success has a story. Every story
            begins at ChessCurve.
          </p>
        </Reveal>
      </div>

      <div className="relative border-y border-[#e6e6e6] bg-[#f5f5f5]">
        <div className="relative mx-auto w-full max-w-[1328px] px-2 py-3 lg:w-[87.8%] lg:px-6 lg:py-3">
          <Reveal className="mx-auto max-w-[820px]">
            <figure className="relative flex flex-col gap-5 overflow-hidden rounded-[18px] border border-[#ececec] bg-white p-3 sm:flex-row sm:gap-10 sm:p-4">
              <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-[12px] bg-[#e9e2d6] sm:aspect-auto sm:h-auto sm:w-[260px] lg:w-[264px]">
                <img
                  decoding="async"
                  src="/assets/trust/story-1.webp"
                  alt="A mother hugging her young son"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <span className="absolute bottom-3 left-3 flex items-center gap-2 text-[13px] font-medium text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.5)]">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M7 4.5v15l13-7.5z" />
                  </svg>
                  Watch
                </span>
              </div>

              <div className="relative flex min-w-0 flex-1 flex-col px-2 pb-2 sm:min-h-[320px] sm:px-0 sm:py-3 sm:pr-4">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.6px] text-[#9c33ff]">
                  <span aria-hidden>❤️</span> Parent Approved
                </span>
                <blockquote
                  className="mt-4 text-[19px] italic leading-[1.35] text-[#0b0b0b] sm:text-[21px] lg:text-[22px]"
                  style={SERIF}
                >
                  &quot;Before ChessCurve, my son enjoyed chess. Today, he follows a structured learning path with clear
                  goals, regular assessments, and visible improvement. The monthly mentor meetings keep us informed
                  every step of the journey.&quot;
                </blockquote>
                <figcaption className="mt-8 sm:mt-auto">
                  <div className="text-[15px] font-medium text-[#0b0b0b]">Priya Shah</div>
                  <div className="mt-0.5 text-[13px] text-[#6b6b6b]">Parent of Aarav • Grade 5</div>
                </figcaption>
                {/* big lavender closing quote, outlined */}
                <svg
                  viewBox="0 0 100 90"
                  className="pointer-events-none absolute bottom-1 right-1 w-[68px] sm:bottom-2 sm:right-2 sm:w-[96px]"
                  aria-hidden
                >
                  {[0, 52].map((x) => (
                    <path
                      key={x}
                      transform={`translate(${x},0)`}
                      d="M6 4h34a4 4 0 0 1 4 4v38c0 20-11 34-31 40l-4-9c10-5 15-12 16-21H6a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4z"
                      fill="#d8c4fb"
                      stroke="#1b1033"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                  ))}
                </svg>
              </div>
            </figure>
          </Reveal>
        </div>
      </div>
      <div className="h-12 sm:h-16" />
    </section>
  );
}
