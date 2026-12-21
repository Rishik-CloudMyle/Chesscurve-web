import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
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
  alternates: { canonical: "/about" },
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
        <div id="vision"><VisionMission /></div>
        <SectionSpacer />
        <div id="story"><OurStory /></div>
        <SectionSpacer />
        <div id="why-we-exist"><WhyExists /></div>
        <SectionSpacer />
        <div id="who-we-serve"><WhoWeServe /></div>
        <SectionSpacer />
        <div id="values"><CoreValues /></div>
        <SectionSpacer />
        <div id="leaders"><Leaders /></div>
        <SectionSpacer />
        <div id="csr"><CSRImpact /></div>
        <SectionSpacer />
        <FinalCTA />
        <SectionSpacer />
      </main>
      <Footer />
      <CopyRights />
    </>
  );
}
