import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import MobileBrandBand from "@/components/sections/MobileBrandBand";
import AboutHero from "@/components/about/AboutHero";
import VisionMission from "@/components/about/VisionMission";
import OurStory from "@/components/about/OurStory";
import WhyExists from "@/components/about/WhyExists";
import WhoWeServe from "@/components/about/WhoWeServe";
import CoreValues from "@/components/about/CoreValues";
import Leaders from "@/components/about/Leaders";
import CSRImpact from "@/components/sections/CSRImpact";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import CopyRights from "@/components/sections/CopyRights";
import SectionSpacer from "@/components/SectionSpacer";

export const metadata: Metadata = {
  title: "About Us — ChessCurve",
  description:
    "The world's first digital Chess University. Structured learning, expert coaching, advanced technology, and AI insights in one platform.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Figma "About us" (node 5172:8668). */}
        <AboutHero />
        <SectionSpacer />
        <VisionMission />
        <SectionSpacer />
        <OurStory />
        <SectionSpacer />
        <WhyExists />
        <SectionSpacer />
        <WhoWeServe />
        <SectionSpacer />
        <CoreValues />
        <SectionSpacer />
        <Leaders />
        <SectionSpacer />
        <CSRImpact />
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
