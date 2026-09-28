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
  title: "Game Zone — ChessCurve",
  description:
    "Where practice is made fun and smart. Play AI opponents, solve daily puzzles, earn XP, and track progress in the ChessCurve Game Zone.",
};

// Figma "Game Zone" (desktop 1512 / mobile 390 frames).
export default function GameZonePage() {
  return (
    <>
      <Navbar />
      <main>
        <GameZoneHero />
        <SectionSpacer />
        <PracticeAnytime />
        <SectionSpacer />
        <PuzzleZone />
        <SectionSpacer />
        <DailyPuzzle />
        <SectionSpacer />
        <WhyGameZone />
        <SectionSpacer />
        <FAQ narrowDescription />
        <SectionSpacer />
        <FinalCTA
          primaryLabel="Start 2 Free Sessions"
          secondaryLabel="Try the Game Zone Demo"
          teamHref="/#reserve"
          titleTop="Ready to experience"
          titleAccent="smart practice?"
          subtitle="Play AI. Solve puzzles. Earn XP. Track progress."
        />
        <SectionSpacer />
      </main>
      <Footer />
      <CopyRights />
    </>
  );
}
