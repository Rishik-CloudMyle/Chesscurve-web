import Reveal from "@/lib/Reveal";
import SectionEyebrow from "../SectionEyebrow";

/* Figma "About us" / "Testimonials section" (node 5205:7633) — despite the
   layer name, this is "Our core values": an 8-card icon grid on a light-grey
   band. Every icon below is the real illustrated Figma export. */

const VALUES = [
  { icon: "/assets/about/value-quality.svg", title: "Quality", body: "World-class coaching and a structured curriculum." },
  { icon: "/assets/about/value-technology.svg", title: "Technology", body: "Using AI and intelligent systems to make learning smarter." },
  { icon: "/assets/about/value-affordability.svg", title: "Affordability", body: "Premium chess education should be accessible to more families." },
  { icon: "/assets/about/value-results.svg", title: "Results", body: "We focus on measurable progress, not just attendance." },
  { icon: "/assets/about/value-community.svg", title: "Community", body: "Creating a culture where students learn, compete, celebrate, and grow together." },
  { icon: "/assets/about/value-impact.svg", title: "Impact", body: "Using ChessCurve to create positive change beyond the chessboard." },
  { icon: "/assets/about/value-personalisation.svg", title: "Personalisation", body: "Personalised learning that adapts to every child's goals, pace, & progress." },
  { icon: "/assets/about/value-excellence.svg", title: "Excellence", body: "Committed to excellence in coaching, learning, and student experiences." },
];

export default function CoreValues() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <div className="relative mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-6 pt-16 sm:pt-20">
        <Reveal className="mx-auto flex max-w-[680px] flex-col items-center gap-4 pb-14 text-center">
          <SectionEyebrow tone="purple">Our core values</SectionEyebrow>
          <h2 className="text-[28px] font-medium leading-[1.2] text-[#0b0b0b] sm:text-[38px] lg:text-[48px] lg:leading-[54px] lg:tracking-[-1.44px]">
            Built on trust. Driven by
            <br />
            <span
              className="bg-[linear-gradient(134deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent"
              style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
            >
              Every Child&apos;s Growth.
            </span>
          </h2>
          <p className="max-w-[460px] text-[15px] leading-7 tracking-[-0.18px] text-[#535353] sm:text-[18px] sm:leading-[28px]">
            Great chess education starts with trust, grows through meaningful learning, and
            inspires every child to improve.
          </p>
        </Reveal>
      </div>

      <div className="border-t border-[#e6e6e6]">
        <Reveal delay={0.1} className="mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-6">
          <div className="flex flex-wrap justify-center gap-6 bg-[#f5f5f5] p-6">
            {VALUES.map((v) => (
              <div
                key={v.title}
                className="flex w-[290px] flex-col items-center gap-5 rounded-[16px] border border-[#e6e6e6] bg-white p-6 text-center"
              >
                <img src={v.icon} alt="" className="h-[100px] w-auto object-contain" />
                <div className="flex flex-col gap-1">
                  <p className="text-[16px] font-medium text-[#0b0b0b]">{v.title}</p>
                  <p className="text-[14px] leading-5 text-[#535353]">{v.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
