import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import GameZoneHero from "@/components/gamezone/GameZoneHero";
import PracticeAnytime from "@/components/gamezone/PracticeAnytime";
import PuzzleZone from "@/components/gamezone/PuzzleZone";
import DailyPuzzle from "@/components/gamezone/DailyPuzzle";
import WhyGameZone from "@/components/gamezone/WhyGameZone";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import CopyRights from "@/components/sections/CopyRights";
import SectionSpacer from "@/components/SectionSpacer";

export const metadata: Metadata = {
  alternates: { canonical: "/gamezone" },
  title: "Game Zone — ChessCurve",
  description:
    "Where practice is made fun and smart. Play AI opponents, solve daily puzzles, earn XP, and track progress in the ChessCurve Game Zone.",
};

// The landing FAQ copy, with the Game Zone frame's "FIDE-certified" spelling.
const GAMEZONE_FAQS = [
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

// Figma "Game Zone" (desktop 1512 / mobile 390 frames).
export default function GameZonePage() {
  return (
    <>
      <Navbar />
      <main>
        <GameZoneHero />
        <SectionSpacer />
        <div id="practice"><PracticeAnytime /></div>
        <SectionSpacer />
        <div id="puzzle-zone"><PuzzleZone /></div>
        <SectionSpacer />
        <div id="daily-puzzle"><DailyPuzzle /></div>
        <SectionSpacer />
        <div id="why-gamezone"><WhyGameZone /></div>
        <SectionSpacer />
        <FAQ narrowDescription gameZone faqs={GAMEZONE_FAQS} />
        <SectionSpacer />
        <FinalCTA
          primaryLabel="Start 2 Free Sessions"
          secondaryLabel="Try the Game Zone Demo"
          teamHref="/#reserve"
          titleTop="Ready to experience"
          titleAccent="smart practice?"
          subtitle="Play AI. Solve puzzles. Earn XP. Track progress."
          gameZone
        />
        <SectionSpacer />
      </main>
      <Footer />
      <CopyRights />
    </>
  );
}
