import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import ProgramHero from "@/components/program/ProgramHero";
import MarqueeStrip from "@/components/program/MarqueeStrip";
import Philosophy from "@/components/program/Philosophy";
import ProgramJourney from "@/components/program/ProgramJourney";
import SemesterStructure from "@/components/program/SemesterStructure";
import ChildReceives from "@/components/program/ChildReceives";
import MilestonesCertificates from "@/components/program/MilestonesCertificates";
import LearningFormats from "@/components/program/LearningFormats";
import SmartStart from "@/components/program/SmartStart";
import Footer from "@/components/sections/Footer";
import CopyRights from "@/components/sections/CopyRights";
import SectionSpacer from "@/components/SectionSpacer";

export const metadata: Metadata = {
  title: "Program — ChessCurve",
  description:
    "From First Move to Grandmaster: A complete academic pathway in chess with semester-based learning, AI-powered insights, expert coaching, assessments, and real milestones.",
};

export default function ProgramPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section with Dashboard & Cheeku */}
        <ProgramHero />

        {/* Marquee Strip */}
        <MarqueeStrip />

        {/* Our Philosophy with Pedestal Chess Pieces */}
        <Philosophy />
        <SectionSpacer />

        {/* Choose Your Chess Journey - Graduation & Post Graduation Cards */}
        <ProgramJourney />
        <SectionSpacer />

        {/* How Does a Semester Work? - 24 Chapters & Final Exam Flow */}
        <SemesterStructure />
        <SectionSpacer />

        {/* What Does Your Child Receive? - Blue & Purple Cards */}
        <ChildReceives />
        <SectionSpacer />

        {/* Official Academic Milestones, Recognised at Every Stage - 3 Certificates */}
        <MilestonesCertificates />
        <SectionSpacer />

        {/* Choose Your Learning Format - 1-on-1, Buddy, Group Classes */}
        <LearningFormats />
        <SectionSpacer />

        {/* Smart Start - Start at the Right Level. Not at the Beginning */}
        <SmartStart />
        <SectionSpacer />
      </main>
      <Footer />
      <CopyRights />
    </>
  );
}
