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
import Scholarship from "@/components/sections/Scholarship";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import CopyRights from "@/components/sections/CopyRights";
import SectionSpacer from "@/components/SectionSpacer";

export const metadata: Metadata = {
  alternates: { canonical: "/program" },
  title: "Program — ChessCurve",
  description:
    "From First Move to Grandmaster: A complete academic pathway in chess with semester-based learning, AI-powered insights, expert coaching, assessments, and real milestones.",
};

const PROGRAM_FAQS = [
  {
    q: "Which program is right for my child?",
    a: "Graduation is the 6-semester structured program built for beginners through advanced players. Post-Graduation is the 4-semester advanced program for experienced and rated players focused on competitive preparation. Most students begin with Graduation and continue into Post-Graduation afterwards.",
  },
  {
    q: "What level does my child start at?",
    a: "Not necessarily at the beginning. Every student takes a Smart Start assessment first, so they join at the semester that matches their current level.",
  },
  {
    q: "How does the mentor evaluation work?",
    a: "Our coaches assess four areas — game performance, accuracy and playing patterns, puzzle strength, and an overall coach evaluation — to place your child at the right level, curriculum, and training.",
  },
  {
    q: "How many semesters are there?",
    a: "Graduation has 6 semesters, grouped into Foundation (1–2), Development (3–4), and Advanced (5–6). Post-Graduation adds 4 more semesters: Mastery (1–2) and Elite (3–4).",
  },
  {
    q: "How many chapters are in each semester?",
    a: "Every semester has 24 chapters, taught in three blocks of 8. Each chapter includes a live 45-minute class, theory notes, 3-level homework, doubt clearing, and 24/7 AI support.",
  },
  {
    q: "How do semester examinations work?",
    a: "A mid-semester exam follows each block of 8 chapters. After chapter 24 comes the final semester examination: the hall ticket is released, an exam slot is booked, the exam is taken, and results decide promotion to the next semester.",
  },
  {
    q: "What happens after Graduation?",
    a: "Graduates receive a cap and certificate at a graduation ceremony, plus lifetime mentorship, free masterclasses, tournament opportunities, and access to ChessCurve content — and can continue into Post-Graduation.",
  },
  {
    q: "Who is eligible for Post-Graduation?",
    a: "Experienced and rated players — typically around 2100 and above — who have completed Graduation or already play at that level, and want serious competitive preparation on the path toward CM, FM, IM, and GM titles.",
  },
];

export default function ProgramPage() {
  return (
    <>
      <Navbar />
      {/* Figma lays Geist out ~1.3% narrower than browsers do (same font file);
         this inherited tracking puts phone line breaks where the mobile frame has
         them. Text with its own tracking (all headings) is unaffected. */}
      <main className="max-lg:tracking-[-0.013em]">
        {/* Hero Section with Dashboard & Cheeku */}
        <ProgramHero />

        {/* Marquee Strip */}
        <MarqueeStrip />

        {/* Our Philosophy with Pedestal Chess Pieces */}
        <div id="philosophy"><Philosophy /></div>
        <SectionSpacer />

        {/* Choose Your Chess Journey - Graduation & Post Graduation Cards */}
        <div id="program-journey"><ProgramJourney /></div>
        <SectionSpacer />

        {/* How Does a Semester Work? - 24 Chapters & Final Exam Flow */}
        <div id="semester"><SemesterStructure /></div>
        <SectionSpacer />

        {/* What Does Your Child Receive? - Blue & Purple Cards */}
        <div id="benefits"><ChildReceives /></div>
        <SectionSpacer />

        {/* Official Academic Milestones, Recognised at Every Stage - 3 Certificates */}
        <div id="certificates"><MilestonesCertificates /></div>
        <SectionSpacer />

        {/* Choose Your Learning Format - 1-on-1, Buddy, Group Classes */}
        <div id="formats"><LearningFormats /></div>
        <SectionSpacer />

        {/* Smart Start - Start at the Right Level. Not at the Beginning */}
        <div id="smart-start"><SmartStart /></div>
        <SectionSpacer />

        {/* Need Financial Assistance? - Scholarship panel */}
        <div id="scholarship-program"><Scholarship accent="orange" showGuide /></div>
        <SectionSpacer />

        {/* Parent Questions - Everything About How The Programs Work */}
        <FAQ
          eyebrow="Parent Questions"
          titleTop="Everything About"
          titleAccent="How The Programs Work."
          faqs={PROGRAM_FAQS}
          mobileText15
          narrowDescription
        />
        <SectionSpacer />

        {/* Start Your Child's Chess Journey Today */}
        <FinalCTA primaryLabel="Book Your Demo" teamHref="/#reserve" largeMobileTitle />
        <SectionSpacer />
      </main>
      <Footer />
      <CopyRights />
    </>
  );
}
