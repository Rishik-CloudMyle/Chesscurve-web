import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import TechHero from "@/components/technology/TechHero";
import TechHub from "@/components/technology/TechHub";
import SmartClassroom from "@/components/technology/SmartClassroom";
import AIInsights from "@/components/technology/AIInsights";
import BuiltFor from "@/components/technology/BuiltFor";
import TournamentZone from "@/components/technology/TournamentZone";
import Connected from "@/components/technology/Connected";
import Purpose from "@/components/technology/Purpose";
import SeeClassroom from "@/components/technology/SeeClassroom";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import CopyRights from "@/components/sections/CopyRights";
import SectionSpacer from "@/components/SectionSpacer";

export const metadata: Metadata = {
  alternates: { canonical: "/technology" },
  title: "Technology — ChessCurve",
  description:
    "The most advanced digital chess classroom: live coaching, AI learning, practice, tournaments, progress tracking and parent engagement in one platform.",
};

// Figma "Technology Page" (desktop 1512 / mobile 390 frames).
export default function TechnologyPage() {
  return (
    <>
      <Navbar />
      <main>
        <TechHero />
        <SectionSpacer />
        <div id="tech-hub"><TechHub /></div>
        <SectionSpacer />
        <div id="smart-classroom"><SmartClassroom /></div>
        <SectionSpacer />
        <div id="ai-insights"><AIInsights /></div>
        <SectionSpacer />
        <div id="built-for"><BuiltFor /></div>
        <SectionSpacer />
        <div id="tournament-zone"><TournamentZone /></div>
        <SectionSpacer />
        <div id="connected"><Connected /></div>
        <SectionSpacer />
        <div id="purpose"><Purpose /></div>
        <SectionSpacer />
        <SeeClassroom />
        <SectionSpacer />
        <FAQ narrowDescription />
        <SectionSpacer />
        <FinalCTA primaryLabel="Book Your Demo" teamHref="/#reserve" />
        <SectionSpacer />
      </main>
      <Footer />
      <CopyRights />
    </>
  );
}
