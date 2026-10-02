import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { Container } from "../ui";

/* Figma "About us" / "Testimonials  section" (node 5675:7148) — despite the
   layer name this is "Our core values": the heading box, then eight 290px
   cards wrapped and centred on a #f5f5f5 tray that starts with a single
   #e6e6e6 rule.

   The tray has top padding only (Figma `pt-80`, no bottom) — it runs flush
   into the following spacer. */

const VALUES = [
  { icon: "value-quality", name: "Quality", body: "World-class coaching and a structured curriculum." },
  { icon: "value-technology", name: "Technology", body: "Using AI and intelligent systems to make learning smarter." },
  { icon: "value-affordability", name: "Affordability", body: "Premium chess education should be accessible to more families." },
  { icon: "value-results", name: "Results", body: "We focus on measurable progress, not just attendance." },
  { icon: "value-community", name: "Community", body: "Building a culture where students learn, compete, and grow together." },
  { icon: "value-impact", name: "Impact", body: "Using ChessCurve to create positive change beyond the chessboard." },
  { icon: "value-personalisation", name: "Personalisation", body: "Personalised learning that adapts to every child’s goals, pace, & progress." },
  { icon: "value-excellence", name: "Excellence", body: "Committed to excellence in coaching, learning, and student experiences." },
];

export default function CoreValues() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="flex w-full flex-col items-center gap-10 pt-12 lg:gap-14 lg:pt-20">
          <Reveal className="w-full">
            <SectionHeading
              tone="purple"
              eyebrow="Our core values"
              title={
                <>
                  Built on Trust.
                  <br />
                  Driven by <SerifAccent block={false}>Every Child&rsquo;s Growth.</SerifAccent>
                </>
              }
              description="Great chess education starts with trust, grows through meaningful learning, and inspires every child to improve."
            />
          </Reveal>

          {/* Mobile is a horizontal rail, not a wrapped grid: Figma's `grid` is
             a clipped HORIZONTAL row of 240px cards (5675:14078). Stacked, the
             eight 290px cards ran ~1,970px of scroll. Same `no-scrollbar` +
             `overflow-x-auto` + `shrink-0` pattern the AI-classroom and pricing
             tab rows already use. */}
          <div className="w-full border-t border-[#e6e6e6] bg-[#f5f5f5] p-4">
            <Reveal
              stagger
              className="no-scrollbar flex snap-x snap-mandatory items-start gap-3 overflow-x-auto lg:flex-wrap lg:justify-center lg:gap-6 lg:overflow-visible"
            >
              {VALUES.map((v) => (
                <div
                  key={v.name}
                  className="flex w-[240px] shrink-0 snap-start flex-col items-center gap-5 overflow-hidden rounded-[16px] border border-[#e6e6e6] bg-white p-5 lg:w-full lg:max-w-[290px] lg:shrink lg:p-6"
                >
                  <img decoding="async"
                    src={`/assets/about/${v.icon}.svg`}
                    alt=""
                    aria-hidden
                    className="h-[100px] w-[150px] max-w-full shrink-0 object-contain"
                  />
                  <div className="flex w-full flex-col items-center gap-1 text-center">
                    <p className="w-full text-body-base font-medium text-[#0b0b0b]">{v.name}</p>
                    <p className="w-full text-body-xsmall text-[#535353]">{v.body}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </Container>
      {/* rails + bottom rule redrawn above the section's opaque planes and artwork */}
      <PageGrid chessboard={false} bottomRule className="z-10" mobileGutter />
    </section>
  );
}
