import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import WhyHero from "@/components/why/WhyHero";
import ClearPath from "@/components/why/ClearPath";
import RightBalance from "@/components/why/RightBalance";
import WorldClassCoaching from "@/components/why/WorldClassCoaching";
import SeeTheJourney from "@/components/why/SeeTheJourney";
import Ecosystem from "@/components/why/Ecosystem";
import EveryChild from "@/components/why/EveryChild";
import CSRImpact from "@/components/sections/CSRImpact";
import ParentsJourney from "@/components/why/ParentsJourney";
import Rethought from "@/components/why/Rethought";
import MoreThanChess from "@/components/why/MoreThanChess";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import CopyRights from "@/components/sections/CopyRights";
import SectionSpacer from "@/components/SectionSpacer";
import { shantellRegular } from "@/components/why/fonts";

export const metadata: Metadata = {
  alternates: { canonical: "/why-chesscurve" },
  title: "Why ChessCurve — More Than Chess. A Learning Ecosystem.",
  description:
    "A structured chess education: semester pathway, FIDE-rated coaches, AI insights, measurable progress, and a community built around every child.",
};

// The landing FAQ copy, with the frame's "FIDE-certified" spelling.
const WHY_FAQS = [
  {
    q: "What makes ChessCurve different from other chess academies?",
    a: "ChessCurve combines a structured Graduation System, FIDE-rated coaches, AI-powered learning, and the world's most advanced digital classroom to provide a completely different learning experience.",
  },
  {
    q: "What age group is ChessCurve suitable for?",
    a: "ChessCurve is designed for students aged 4+, from complete beginners through to competitive, tournament-ready players.",
  },
  {
    q: "How does the Graduation & Post-Graduation Program work?",
    a: "Students progress through structured semesters, each with clear milestones, assessments, and a certificate — culminating in an official ChessCurve graduation ceremony.",
  },
  {
    q: "Are all coaches FIDE-certified and experienced?",
    a: "Yes — every ChessCurve coach is FIDE-rated and hand-selected for both playing strength and teaching craft.",
  },
  {
    q: "How do you track my child's progress?",
    a: "A dedicated parent dashboard shows AI progress reports, homework, assessments, and semester milestones in real time.",
  },
  {
    q: "What's included in the membership?",
    a: "Live classes, the AI digital classroom, digital semester books, monthly parent-mentor meetings, and access to tournaments and the graduation pathway.",
  },
  {
    q: "Do you offer a free trial and refund?",
    a: "Yes — every plan includes 2 free sessions and a 14-day money-back guarantee.",
  },
  {
    q: "Can my child join if they already have a FIDE rating?",
    a: "Absolutely — we place rated players directly into the Advanced pathway based on their current rating and goals.",
  },
];

// Figma "Why chessCurve" (desktop 6311:1319 / mobile 6311:16633).
export default function WhyChessCurvePage() {
  return (
    <>
      <Navbar />
      <main className={`${shantellRegular.variable} max-lg:tracking-[-0.013em]`}>
        <WhyHero />
        <SectionSpacer />
        <div id="clear-path"><ClearPath /></div>
        <SectionSpacer />
        <div id="right-balance"><RightBalance /></div>
        <SectionSpacer />
        <div id="world-class-coaching"><WorldClassCoaching /></div>
        <SectionSpacer />
        <div id="see-the-journey"><SeeTheJourney /></div>
        <SectionSpacer />
        <div id="ecosystem"><Ecosystem /></div>
        <SectionSpacer />
        <div id="every-child"><EveryChild /></div>
        <SectionSpacer />
        <CSRImpact whyCopy />
        <SectionSpacer />
        <div id="parents-journey"><ParentsJourney /></div>
        <SectionSpacer />
        <div id="rethought"><Rethought /></div>
        <SectionSpacer />
        <div id="more-than-chess"><MoreThanChess /></div>
        <SectionSpacer />
        <FAQ narrowDescription gameZone orangeAccent faqs={WHY_FAQS} />
        <SectionSpacer />
        <FinalCTA
          primaryLabel="Start 2 Free Sessions"
          secondaryLabel="Try the Game Zone Demo"
          teamHref="/gamezone"
          titleTop="Ready to experience"
          titleAccent="smart practice?"
          subtitle="Play AI. Solve puzzles. Earn XP. Track progress."
          gameZone
          orangeAccent
        />
        <SectionSpacer />
      </main>
      <Footer />
      <CopyRights />
    </>
  );
}
