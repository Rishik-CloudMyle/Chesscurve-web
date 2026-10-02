import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";
import { Accent, Heading } from "./shared";

/* Figma "Built for every child" (desktop 6311:1890, mobile 6311:17204):
   heading, the six 132 × 157 language cards (English selected: violet border,
   check, lifted shadow) and the two pastel chess-piece groups standing on the
   section floor at the column edges. Phones scroll the card row sideways and
   drop the pieces. */

const LANGS = [
  { name: "English", img: "lang-english", w: 84, h: 84, top: 16 },
  { name: "Telugu", img: "lang-telugu", w: 52, h: 78, top: 21 },
  { name: "Hindi", img: "lang-hindi", w: 54, h: 81, top: 21 },
  { name: "Tamil", img: "lang-tamil", w: 53, h: 80, top: 19 },
  { name: "Kannada", img: "lang-kannada", w: 53, h: 80, top: 19 },
  { name: "Malayalam", img: "lang-malayalam", w: 53, h: 80, top: 19 },
];

const SELECTED_SHADOW =
  "drop-shadow(21px 53px 11.5px rgba(0,0,0,0.01)) drop-shadow(12px 30px 9.5px rgba(0,0,0,0.05)) drop-shadow(5px 13px 7px rgba(0,0,0,0.09)) drop-shadow(1px 3px 4px rgba(0,0,0,0.1))";

export default function EveryChild() {
  return (
    <section className="relative overflow-hidden bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        {/* pastel pieces standing on the section floor (desktop) */}
        <img decoding="async"
          src="/assets/why/pieces-left.webp"
          alt=""
          aria-hidden
          className="pointer-events-none absolute bottom-0 left-2 hidden h-[233px] w-[156px] lg:left-6 lg:block"
        />
        <img decoding="async"
          src="/assets/why/pieces-right.webp"
          alt=""
          aria-hidden
          className="pointer-events-none absolute bottom-0 right-2 hidden h-[229px] w-[156.5px] lg:right-6 lg:block"
        />

        <div className="flex flex-col items-center gap-10 pb-12 pt-12 lg:gap-14 lg:pb-20 lg:pt-20">
          <Reveal className="flex w-full justify-center">
            <Heading
              eyebrow="Built for Every Child"
              title={
                <>
                  Chess Education That <Accent>Meets Students Where They Are.</Accent>
                </>
              }
              text="ChessCurve offers a structured path for beginners to advanced players preparing for competition."
            />
          </Reveal>

          <Reveal className="w-full">
            <ul className="flex w-full gap-2.5 overflow-x-auto px-4 [scrollbar-width:none] lg:justify-center lg:overflow-visible lg:px-0 [&::-webkit-scrollbar]:hidden">
              {LANGS.map((l, i) => (
                <li
                  key={l.name}
                  className={`relative h-[149px] w-[132px] shrink-0 rounded-[12px] border bg-white lg:h-[157px] ${
                    i === 0 ? "border-[#560ecb]" : "border-[#e5e5e5]"
                  }`}
                  style={i === 0 ? { filter: SELECTED_SHADOW } : undefined}
                >
                  <img decoding="async"
                    src={`/assets/why/${l.img}.webp`}
                    alt=""
                    aria-hidden
                    className="absolute left-1/2 -translate-x-1/2 object-cover"
                    style={{ width: l.w, height: l.h, top: l.top }}
                  />
                  <span className="absolute inset-x-0 top-[116px] text-center text-[14px] font-medium leading-[18px] text-[#00063d] lg:text-[15px] lg:leading-5">
                    {l.name}
                  </span>
                  {i === 0 && (
                    <img decoding="async"
                      src="/assets/why/check-purple.svg"
                      alt=""
                      aria-hidden
                      className="absolute right-[5.67px] top-[18px] size-4 p-[0.7px]"
                    />
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
      {/* rails + bottom rule redrawn above the section's opaque planes and artwork */}
      <PageGrid chessboard={false} bottomRule className="z-10" mobileGutter />
    </section>
  );
}
