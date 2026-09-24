import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";

export default function ProgramJourney() {
  return (
    <section id="journey" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      {/* Inset #f5f5f5 panel between the column rails, same as the landing Programs section */}
      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="relative overflow-hidden bg-[#f5f5f5] px-2 py-12 lg:p-16">
            {/* Header matching Image 3 */}
            <Reveal className="mx-auto flex max-w-[760px] flex-col items-center gap-5 text-center px-4 mb-14 sm:mb-16">
              {/* Eyebrow Pill */}
              <div className="inline-flex items-center rounded-full bg-[#1b38f5] px-4 py-1.5 shadow-[0px_4px_16px_rgba(27,56,245,0.35)]">
                <span className="text-[13px] font-semibold text-white">Choose Your Chess Journey</span>
              </div>

              {/* Heading */}
              <h2 className="flex flex-col text-[34px] font-medium leading-[1.12] tracking-[-1px] text-[#0b0b0b] sm:text-[46px] lg:text-[54px] lg:leading-[1.1]">
                <span>Two Structured Programs.</span>
                <span
                  className="bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent font-normal"
                  style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                >
                  One Clear Journey.
                </span>
              </h2>

              {/* Subtitle */}
              <p className="max-w-[620px] text-[15px] leading-7 tracking-[-0.15px] text-[#535353] sm:text-[17px]">
                Graduation lays the foundation for advanced play, while Post-Graduation turns it into
                competitive strength—two linked stages of the ChessCurve system.
              </p>
            </Reveal>

            <div className="flex flex-col gap-10 lg:gap-12">
              {/* CARD 1: GRADUATION (Image 3) */}
              <Reveal className="overflow-hidden rounded-[24px] border border-[#e5e7eb] bg-white p-6 sm:p-8 lg:p-10 shadow-[0px_16px_36px_-12px_rgba(0,0,0,0.04)]">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  {/* Left Column: Copy & Stats */}
                  <div className="flex flex-col gap-6 lg:col-span-7">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-white px-3 py-1.5 shadow-sm w-fit">
                      <span className="flex size-6 items-center justify-center rounded-full bg-[#9c33ff] text-white">
                        <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 8.5L4.5 8 12 4l7.5 4L12 11.5z" />
                        </svg>
                      </span>
                      <span className="text-[12px] font-bold tracking-wider text-[#9c33ff]">GRADUATION</span>
                    </div>

                    {/* Title & Desc */}
                    <div className="flex flex-col gap-2.5">
                      <h3 className="text-[24px] font-bold leading-tight text-[#0b0b0b] sm:text-[28px] tracking-tight">
                        Build a strong foundation.
                        <br />
                        Graduate with confidence.
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#555]">
                        A 6-semester structured program designed to take students through a clear progression
                        from beginner to advanced chess.
                      </p>
                    </div>

                    {/* Stats Row */}
                    <div className="flex flex-col gap-2 pt-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#888]">
                        INCLUDE IN GRADUATION:
                      </span>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 rounded-[16px] border border-[#e6e6e6] bg-[#fafafa] p-4 divide-y sm:divide-y-0 sm:divide-x divide-[#e6e6e6]">
                        <div className="flex flex-col pt-1 sm:pt-0">
                          <span className="text-[26px] font-bold leading-tight text-[#0b0b0b]">6</span>
                          <span className="text-[12px] text-[#666]">Total semesters</span>
                        </div>
                        <div className="flex flex-col pt-2 sm:pt-0 sm:pl-4">
                          <span className="text-[26px] font-bold leading-tight text-[#0b0b0b]">24</span>
                          <span className="text-[12px] text-[#666]">Chapters each semester</span>
                        </div>
                        <div className="flex flex-col pt-2 sm:pt-0 sm:pl-4">
                          <span className="text-[26px] font-bold leading-tight text-[#0b0b0b]">18</span>
                          <span className="text-[12px] text-[#666]">Mid-semester exams</span>
                        </div>
                        <div className="flex flex-col pt-2 sm:pt-0 sm:pl-4">
                          <span className="text-[26px] font-bold leading-tight text-[#0b0b0b]">6</span>
                          <span className="text-[12px] text-[#666]">Final exams for graduation</span>
                        </div>
                      </div>
                    </div>

                    {/* Built for badges */}
                    <div className="flex flex-col gap-2 pt-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#888]">
                        BUILT FOR:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#fff0f5] border border-[#ffd1dc] px-3.5 py-1 text-[13px] font-medium text-[#d61f69]">
                          New chess players
                        </span>
                        <span className="rounded-full bg-[#f3e8ff] border border-[#e9d5ff] px-3.5 py-1 text-[13px] font-medium text-[#7e22ce]">
                          Beginners
                        </span>
                        <span className="rounded-full bg-[#fff7ed] border border-[#ffedd5] px-3.5 py-1 text-[13px] font-medium text-[#c2410c]">
                          Intermediate players
                        </span>
                        <span className="rounded-full bg-[#eff6ff] border border-[#dbeafe] px-3.5 py-1 text-[13px] font-medium text-[#1d4ed8]">
                          Advanced players
                        </span>
                        <span className="rounded-full bg-[#ecfdf5] border border-[#a7f3d0] px-3.5 py-1 text-[13px] font-medium text-[#047857]">
                          Experienced players
                        </span>
                        <span className="rounded-full bg-[#fefce8] border border-[#fef08a] px-3.5 py-1 text-[13px] font-medium text-[#a16207]">
                          Rated players
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Purple tinted stage cards */}
                  <div className="relative flex flex-col justify-center gap-3.5 rounded-[20px] bg-[#e6d0ff] p-6 lg:col-span-5 lg:p-8 min-h-[360px] overflow-hidden">
                    {/* Decorative purple star shapes */}
                    <img
                      src="/assets/programs/blob-purple-1.svg"
                      alt=""
                      aria-hidden
                      className="pointer-events-none absolute -left-8 -top-8 w-28 opacity-80"
                    />
                    <img
                      src="/assets/programs/blob-purple-2.svg"
                      alt=""
                      aria-hidden
                      className="pointer-events-none absolute -bottom-10 -right-8 w-36 opacity-80"
                    />

                    {/* Stage 1 */}
                    <div className="relative z-10 flex items-center justify-between rounded-[14px] bg-white p-4 shadow-[0px_4px_12px_rgba(0,0,0,0.04)]">
                      <div>
                        <p className="text-[15px] font-semibold text-[#0b0b0b]">Stage: Foundation</p>
                        <p className="text-[13px] text-[#666]">Semester 1-2</p>
                      </div>
                      <span className="flex items-center gap-1.5 rounded-[8px] bg-[#ffd91f]/20 px-2.5 py-1 text-[13px] font-bold text-[#b45309]">
                        <span>★</span>
                        <span>500-1000</span>
                      </span>
                    </div>

                    {/* Stage 2 */}
                    <div className="relative z-10 flex items-center justify-between rounded-[14px] bg-white p-4 shadow-[0px_4px_12px_rgba(0,0,0,0.04)]">
                      <div>
                        <p className="text-[15px] font-semibold text-[#0b0b0b]">Stage: Development</p>
                        <p className="text-[13px] text-[#666]">Semester 3-4</p>
                      </div>
                      <span className="flex items-center gap-1.5 rounded-[8px] bg-[#ffd91f]/20 px-2.5 py-1 text-[13px] font-bold text-[#b45309]">
                        <span>★</span>
                        <span>1000-1600</span>
                      </span>
                    </div>

                    {/* Stage 3 */}
                    <div className="relative z-10 flex items-center justify-between rounded-[14px] bg-white p-4 shadow-[0px_4px_12px_rgba(0,0,0,0.04)]">
                      <div>
                        <p className="text-[15px] font-semibold text-[#0b0b0b]">Stage: Advanced</p>
                        <p className="text-[13px] text-[#666]">Semester 5-6</p>
                      </div>
                      <span className="flex items-center gap-1.5 rounded-[8px] bg-[#ffd91f]/20 px-2.5 py-1 text-[13px] font-bold text-[#b45309]">
                        <span>★</span>
                        <span>1600-2100</span>
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* CARD 2: POST GRADUATION (Image 4) */}
              <Reveal className="overflow-hidden rounded-[24px] border border-[#e5e7eb] bg-white p-6 sm:p-8 lg:p-10 shadow-[0px_16px_36px_-12px_rgba(0,0,0,0.04)]">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  {/* Left Column: Pink tinted stage cards */}
                  <div className="relative flex flex-col justify-center gap-3.5 rounded-[20px] bg-[#fee5f5] p-6 lg:col-span-5 lg:p-8 min-h-[360px] overflow-hidden order-2 lg:order-1">
                    {/* Decorative pink blob shapes */}
                    <img
                      src="/assets/programs/blob-pink-1.svg"
                      alt=""
                      aria-hidden
                      className="pointer-events-none absolute -left-8 -top-8 w-28 opacity-70"
                    />
                    <img
                      src="/assets/programs/blob-pink-2.svg"
                      alt=""
                      aria-hidden
                      className="pointer-events-none absolute -bottom-12 -left-10 w-44 opacity-80"
                    />

                    {/* Stage 1 */}
                    <div className="relative z-10 flex items-center justify-between rounded-[14px] bg-white p-4 shadow-[0px_4px_12px_rgba(0,0,0,0.04)]">
                      <div>
                        <p className="text-[15px] font-semibold text-[#0b0b0b]">Stage: Mastery</p>
                        <p className="text-[13px] text-[#666]">Semester 1-2</p>
                      </div>
                      <span className="flex items-center gap-1.5 rounded-[8px] bg-[#ffd91f]/20 px-2.5 py-1 text-[13px] font-bold text-[#b45309]">
                        <span>★</span>
                        <span>2100-2400</span>
                      </span>
                    </div>

                    {/* Stage 2 */}
                    <div className="relative z-10 flex items-center justify-between rounded-[14px] bg-white p-4 shadow-[0px_4px_12px_rgba(0,0,0,0.04)]">
                      <div>
                        <p className="text-[15px] font-semibold text-[#0b0b0b]">Stage: Elite</p>
                        <p className="text-[13px] text-[#666]">Semester 3-4</p>
                      </div>
                      <span className="flex items-center gap-1.5 rounded-[8px] bg-[#ffd91f]/20 px-2.5 py-1 text-[13px] font-bold text-[#b45309]">
                        <span>★</span>
                        <span>2400+</span>
                      </span>
                    </div>
                  </div>

                  {/* Right Column: Copy & Stats */}
                  <div className="flex flex-col gap-6 lg:col-span-7 order-1 lg:order-2">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#e5e7eb] bg-white px-3 py-1.5 shadow-sm w-fit">
                      <span className="flex size-6 items-center justify-center rounded-full bg-[#ec1380] text-white">
                        <svg className="size-3.5" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
                        </svg>
                      </span>
                      <span className="text-[12px] font-bold tracking-wider text-[#ec1380]">POST GRADUATION</span>
                    </div>

                    {/* Title & Desc */}
                    <div className="flex flex-col gap-2.5">
                      <h3 className="text-[24px] font-bold leading-tight text-[#0b0b0b] sm:text-[28px] tracking-tight">
                        For players ready to go further.
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#555]">
                        A 4-semester advanced program for experienced and rated players who want serious
                        competitive preparation.
                      </p>
                    </div>

                    {/* Stats Row */}
                    <div className="flex flex-col gap-2 pt-2">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#888]">
                        INCLUDE IN GRADUATION:
                      </span>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 rounded-[16px] border border-[#e6e6e6] bg-[#fafafa] p-4 divide-y sm:divide-y-0 sm:divide-x divide-[#e6e6e6]">
                        <div className="flex flex-col pt-1 sm:pt-0">
                          <span className="text-[26px] font-bold leading-tight text-[#0b0b0b]">4</span>
                          <span className="text-[12px] text-[#666]">Total semesters</span>
                        </div>
                        <div className="flex flex-col pt-2 sm:pt-0 sm:pl-4">
                          <span className="text-[26px] font-bold leading-tight text-[#0b0b0b]">24</span>
                          <span className="text-[12px] text-[#666]">Chapters each semester</span>
                        </div>
                        <div className="flex flex-col pt-2 sm:pt-0 sm:pl-4">
                          <span className="text-[26px] font-bold leading-tight text-[#0b0b0b]">12</span>
                          <span className="text-[12px] text-[#666]">Mid-semester exams</span>
                        </div>
                        <div className="flex flex-col pt-2 sm:pt-0 sm:pl-4">
                          <span className="text-[26px] font-bold leading-tight text-[#0b0b0b]">4</span>
                          <span className="text-[12px] text-[#666]">Final exams for graduation</span>
                        </div>
                      </div>
                    </div>

                    {/* Built for badges */}
                    <div className="flex flex-col gap-2 pt-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#888]">
                        BUILT FOR:
                      </span>
                      <div className="flex flex-wrap gap-2">
                        <span className="rounded-full bg-[#f3e8ff] border border-[#e9d5ff] px-3.5 py-1 text-[13px] font-medium text-[#7e22ce]">
                          Experienced players
                        </span>
                        <span className="rounded-full bg-[#eff6ff] border border-[#dbeafe] px-3.5 py-1 text-[13px] font-medium text-[#1d4ed8]">
                          Competitive preparation
                        </span>
                        <span className="rounded-full bg-[#fdf2f8] border border-[#fbcfe8] px-3.5 py-1 text-[13px] font-medium text-[#be185d]">
                          Advanced chess development
                        </span>
                        <span className="rounded-full bg-[#fffbeb] border border-[#fde68a] px-3.5 py-1 text-[13px] font-medium text-[#b45309]">
                          Rated players
                        </span>
                        <span className="rounded-full bg-[#ecfdf5] border border-[#a7f3d0] px-3.5 py-1 text-[13px] font-medium text-[#047857]">
                          Path toward CM • FM • IM • GM
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
