import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import MobileBrandBand from "@/components/sections/MobileBrandBand";
import ProgramHero from "@/components/program/ProgramHero";
import LearningFormats from "@/components/program/LearningFormats";
import BeyondGraduation from "@/components/program/BeyondGraduation";
import Certification from "@/components/program/Certification";
import EcosystemGrid from "@/components/program/EcosystemGrid";
import Programs from "@/components/sections/Programs";
import ComparisonTable from "@/components/sections/ComparisonTable";
import Scholarship from "@/components/sections/Scholarship";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import CopyRights from "@/components/sections/CopyRights";
import SectionSpacer from "@/components/SectionSpacer";

export const metadata: Metadata = {
  title: "Program — ChessCurve",
  description:
    "A complete academic pathway in chess: semester-based learning, AI-powered insights, expert coaching, assessments and officially recognised milestones.",
};

export default function ProgramPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Figma "Program Page" (node 5273:1170). */}
        <ProgramHero />
        <SectionSpacer />
        <LearningFormats />
        <SectionSpacer />
        <BeyondGraduation />
        <SectionSpacer />
        <Certification />
        <SectionSpacer />
        <EcosystemGrid />
        <SectionSpacer />
        <Programs />
        <SectionSpacer />
        <ComparisonTable />
        <SectionSpacer />
        <Scholarship />
        <SectionSpacer />
        <FAQ />
        <SectionSpacer />
        <FinalCTA />
        <SectionSpacer />
      </main>
      <Footer />
      <MobileBrandBand />
      <CopyRights />
    </>
  );
}
