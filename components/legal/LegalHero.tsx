import type { ReactNode } from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Hero shared by the legal pages (Privacy Policy, Terms & Conditions, Refund
   Policy — desktop 1512 / mobile 390 frames): purple eyebrow, a one-line
   title with the serif accent inline, then the intro copy when there is
   one. No media band, so the section closes on its own bottom hairline. */
export default function LegalHero({
  eyebrow,
  title,
  accent,
  children,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  /** the line under the title; omitted on pages that open straight into the sections */
  children?: ReactNode;
}) {
  return (
    <section id="top" className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <Reveal className="flex w-full flex-col items-center gap-5 px-2 pb-16 pt-12 text-center lg:pb-24 lg:pt-20">
          <SectionEyebrow tone="purple" className="!px-[11px] !py-[5px] max-lg:!py-1">
            {eyebrow}
          </SectionEyebrow>

          <div className="flex w-full max-w-[624px] flex-col items-center gap-2 lg:gap-4">
            <h1 className="w-full text-[38px] font-medium leading-[46px] tracking-[-0.03em] text-[#0b0b0b] lg:text-heading-xlarge lg:leading-[70px]">
              {title}{" "}
              <SerifAccent block={false} className="pb-[0.14em] pr-[0.06em] -mb-[0.14em]">
                {accent}
              </SerifAccent>
            </h1>

            {children && (
              <p className="w-full max-w-[342px] text-[16px] leading-6 tracking-[-0.01em] text-[#404040] lg:max-w-[500px] lg:text-body-medium">
                {children}
              </p>
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
