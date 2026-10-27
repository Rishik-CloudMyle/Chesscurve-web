import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";
import { Heading, SHEEN_ORANGE } from "./shared";

/* Figma "Programs Sections" / The ChessCurve Difference (desktop 6311:2460,
   mobile 6311:17774): grey panel, heading ("Rethought." in orange Geist), and
   one white comparison card — "Traditional Chess Coaching" with grey crosses
   and the parents-question card, beside (phones: above) the orange
   "Created to change that." card with white checks. */

const OLD = [
  "Random lessons",
  "Limited visibility",
  "Separate tools",
  "Practice outside the classroom",
  "No defined destination",
  "Limited parent involvement",
  "Coaching-focused",
];

const NEW = [
  "Structured semester pathway",
  "Parent Dashboard & progress insights",
  "One integrated digital ecosystem",
  "Integrated practice & Game Zone",
  "Graduation & Post-Graduation pathway",
  "Continuous parent connection",
  "Education + Technology + Coaching",
];

const ORANGE_SHADOW =
  "0px 92px 55px 0px rgba(0,0,0,0.01), 0px 41px 41px 0px rgba(0,0,0,0.02), 0px 10px 22px 0px rgba(0,0,0,0.02)";
const LOGO_SHADOW =
  "drop-shadow(0px 34px 7px rgba(0,0,0,0.01)) drop-shadow(0px 19px 5.5px rgba(0,0,0,0.03)) drop-shadow(0px 9px 4.5px rgba(0,0,0,0.04)) drop-shadow(0px 2px 2.5px rgba(0,0,0,0.05))";

export default function Rethought() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="flex flex-col items-center gap-10 bg-[#f5f5f5] px-2 py-12 lg:gap-14 lg:px-4 lg:py-20">
            <Reveal className="flex w-full justify-center">
              <Heading
                eyebrow="The ChessCurve Difference"
                title={
                  <>
                    Traditional Chess Coaching,{" "}
                    <span className="bg-[linear-gradient(100deg,#ff8633_0%,#ff6800_100%)] bg-clip-text text-transparent">Rethought.</span>
                  </>
                }
                text="Rather than making a huge comparison table with claims about competitors, I'd use a much cleaner comparison:"
              />
            </Reveal>

            <Reveal className="flex w-full max-w-[986px] flex-col items-stretch gap-3 rounded-[24px] border border-[#e6e6e6] bg-white p-3 lg:flex-row lg:items-start lg:gap-6">
              {/* traditional coaching */}
              <div className="flex min-w-0 flex-1 flex-col gap-6 rounded-[24px] p-3 lg:p-8">
                <div className="flex flex-col gap-2 pt-2">
                  <p className="text-[15px] leading-6 text-[#535353] lg:text-[16px]">With other platform</p>
                  <p className="text-[18px] font-medium leading-7 tracking-[-0.01em] text-[#0b0b0b] lg:text-[20px]">Traditional Chess Coaching</p>
                </div>
                <span aria-hidden className="h-px w-full bg-[#e6e6e6]" />
                <ul className="flex flex-col gap-4">
                  {OLD.map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <img decoding="async" src="/assets/why/cross-grey.svg" alt="" aria-hidden className="size-6 shrink-0" />
                      <span className="min-w-0 flex-1 text-[14px] leading-[18px] text-[#0b0b0b] lg:leading-5">{t}</span>
                    </li>
                  ))}
                </ul>
                <div
                  className="flex items-end gap-3 overflow-hidden rounded-[24px] border-2 border-white"
                  style={{ backgroundImage: "linear-gradient(90deg,rgba(255,255,255,0.3),rgba(255,255,255,0.3)),linear-gradient(90deg,#ffefd3,#ffefd3)" }}
                >
                  <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 self-stretch py-[30px] pl-[22px] lg:py-[22px]">
                    <p className="text-[12px] font-semibold uppercase leading-3 tracking-[0.04em] text-[#fb9d05]">Parents Questions</p>
                    <p className="max-w-[165px] font-hand text-[15px] font-medium leading-[17px] text-[#0b0b0b] lg:max-w-none lg:text-[18px] lg:leading-6">
                      “Is my child really progressing?”
                    </p>
                  </div>
                  <img decoding="async"
                    src="/assets/why/parent-q.webp"
                    alt=""
                    aria-hidden
                    className="h-[83px] w-[105px] shrink-0 lg:h-[139px] lg:w-[174px]"
                  />
                </div>
              </div>

              {/* with ChessCurve */}
              <div
                className="relative flex min-w-0 flex-1 flex-col gap-6 self-stretch overflow-hidden rounded-[24px] border border-white/[0.12] p-5 pt-6 lg:p-8"
                style={{ backgroundImage: SHEEN_ORANGE, boxShadow: ORANGE_SHADOW }}
              >
                <span className="relative block size-16 shrink-0" style={{ filter: LOGO_SHADOW }}>
                  <span className="absolute inset-0 rounded-[20px] bg-white" />
                  <span className="absolute left-1/2 top-1/2 h-10 w-6 -translate-x-1/2 -translate-y-1/2">
                    <img decoding="async" src="/assets/why/logo-body.svg" alt="" aria-hidden className="absolute left-0 top-[6.55px] h-[33.4px] w-6" />
                    <img decoding="async" src="/assets/why/logo-cap.svg" alt="" aria-hidden className="absolute left-[2px] top-0 h-[11.13px] w-[17.46px]" />
                  </span>
                </span>
                <div className="flex flex-col gap-2 pt-2">
                  <p className="text-[15px] leading-6 text-white/90 lg:text-[16px]">With ChessCurve</p>
                  <p className="text-[18px] font-semibold leading-7 tracking-[-0.01em] text-white lg:text-[20px]">Created to change that.</p>
                </div>
                <span aria-hidden className="h-px w-full bg-[#e6e6e6]/30" />
                <ul className="flex flex-col gap-4">
                  {NEW.map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <img decoding="async" src="/assets/why/check-white.svg" alt="" aria-hidden className="size-6 shrink-0 p-[1.1px]" />
                      <span className={`min-w-0 flex-1 text-[15px] leading-6 text-white lg:text-[16px] ${t.startsWith("Education") ? "whitespace-nowrap" : ""}`}>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
