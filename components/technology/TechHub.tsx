import Reveal from "@/lib/Reveal";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import { HeadingBand, PanelSection } from "./shared";

/* Figma "One Complete Digital Classroom".

   Desktop: ten feature cards around Cheeku on a #f5f5f5 panel (1248 × 991),
   tied to him by dashed spokes. The spokes and Cheeku are the design's art
   (hub-art, with the cards painted out); the cards are real text laid on the
   exact coordinates, scaled with the panel (cqw) so they stay registered.
   Below xl: Cheeku, then the mobile frame's single-column list. */

type Item = { key: string; title: string; desc: string; x: number; y: number; iconRight?: boolean };

const ITEMS: Item[] = [
  { key: "live", title: "Live Interactive Classes", desc: "Learn live with expert coaches.", x: 441, y: 75 },
  { key: "ai", title: "AI Cheeku Feedback & Reports", desc: "Get smart feedback on your gameplay.", x: 764, y: 226 },
  { key: "puzzle", title: "Puzzle & Practice Zone", desc: "Practice puzzles and improve your skills.", x: 825, y: 377 },
  { key: "tournament", title: "Tournament Arena", desc: "Practice, compete, and test your skills.", x: 825, y: 528 },
  { key: "gamezone", title: "Game Zone", desc: "Play, explore, and enjoy chess.", x: 764, y: 679 },
  { key: "assess", title: "Assessments & Certifications", desc: "Track learning with assessments.", x: 441, y: 830 },
  { key: "progress", title: "Personal Progress Dashboard", desc: "Track your progress and achievements.", x: 121, y: 679, iconRight: true },
  { key: "badges", title: "Badges, Achievements & XP", desc: "Earn rewards as you improve.", x: 58, y: 528, iconRight: true },
  { key: "recordings", title: "Class Recordings & Summaries", desc: "Review lessons anytime.", x: 58, y: 377, iconRight: true },
  { key: "classroom", title: "Digital Classroom Access", desc: "Access your learning experience.", x: 121, y: 226, iconRight: true },
];

const PW = 1248;
const PH = 991;
const cq = (px: number) => `${(px / PW) * 100}cqw`;

export default function TechHub() {
  return (
    <>
      <HeadingBand>
        <Reveal>
          <SectionHeading
            tone="pink"
            eyebrow="One Complete Digital Classroom"
            title={
              <>
                Everything Your Child Needs.{" "}
                <SerifAccent block={false} className="pb-[0.14em] -mb-[0.14em] lg:block">
                  In One Place.
                </SerifAccent>
              </>
            }
            description="No switching between different apps for classes, practice, tournaments, homework, and progress."
          />
        </Reveal>
      </HeadingBand>

      <PanelSection className="bg-[#f5f5f5]">
        {/* desktop canvas */}
        <div className="@container relative hidden w-full xl:block" style={{ aspectRatio: `${PW} / ${PH}` }}>
          <img decoding="async" src="/assets/technology/hub-art.webp" alt="" aria-hidden className="absolute inset-0 size-full" />
          {ITEMS.map((it) => (
            <div
              key={it.key}
              className={`absolute flex items-center border border-[#e6e6e6] bg-white ${
                it.iconRight ? "flex-row-reverse text-right" : ""
              }`}
              style={{
                left: `${(it.x / PW) * 100}%`,
                top: `${(it.y / PH) * 100}%`,
                width: `${(349 / PW) * 100}%`,
                height: `${(85 / PH) * 100}%`,
                padding: `0 ${cq(14)}`,
                gap: cq(10),
                borderRadius: cq(16),
              }}
            >
              <img decoding="async" src={`/assets/technology/hub-${it.key}.png`} alt="" style={{ width: cq(50), height: cq(50) }} />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-[#0b0b0b]" style={{ fontSize: cq(17.5), lineHeight: cq(26), letterSpacing: "-0.02em", whiteSpace: "nowrap" }}>
                  {it.title}
                </p>
                <p className="text-[#535353]" style={{ fontSize: cq(13.5), lineHeight: cq(20), marginTop: cq(3), whiteSpace: "nowrap" }}>
                  {it.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* mobile / tablet */}
        <div className="flex flex-col items-center px-3 pb-6 pt-5 xl:hidden">
          <img decoding="async" src="/assets/technology/m-hub-robot.webp" alt="Cheeku, arms open" className="w-[210px]" />
          <ul className="mt-2 grid w-full grid-cols-1 gap-3 md:grid-cols-2">
            {ITEMS.map((it) => (
              <li key={it.key} className="flex items-center gap-3 rounded-[16px] border border-[#e6e6e6] bg-white px-3.5 py-4">
                <img decoding="async" src={`/assets/technology/hub-${it.key}.png`} alt="" className="size-[46px] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[16px] font-medium leading-6 text-[#0b0b0b]">{it.title}</p>
                  <p className="text-[13px] leading-5 tracking-[-0.01em] text-[#535353]">{it.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </PanelSection>
    </>
  );
}
