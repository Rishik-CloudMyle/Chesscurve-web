import type { ReactNode } from "react";
import Navbar from "../sections/Navbar";
import Footer from "../sections/Footer";
import CopyRights from "../sections/CopyRights";
import SectionSpacer from "../SectionSpacer";
import LegalHero from "./LegalHero";
import LegalContent, { type LegalSection } from "./LegalContent";

/** The full legal-page frame: hero, spacer, numbered sections, spacer, footer. */
export default function LegalPage({
  eyebrow,
  title,
  accent,
  intro,
  sections,
  preface,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  intro?: ReactNode;
  sections: LegalSection[];
  preface?: ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main>
        <LegalHero eyebrow={eyebrow} title={title} accent={accent}>
          {intro}
        </LegalHero>
        <SectionSpacer />
        <LegalContent sections={sections} preface={preface} />
        <SectionSpacer />
      </main>
      <Footer />
      <CopyRights />
    </>
  );
}
