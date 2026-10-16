import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { BulletList, P, type LegalSection } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: "Terms & Conditions — ChessCurve",
  description:
    "The terms that govern access to ChessCurve's chess programs, online classes, practice activities, tournaments, and AI-powered learning tools.",
};

const SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    body: (
      <>
        <P>
          Welcome to ChessCurve. These Terms &amp; Conditions govern your access to its educational
          services, including chess programs, online classes, practice activities, tournaments,
          AI-powered learning tools, and related features.
        </P>
        <P>If you do not agree with these terms, please discontinue using our services.</P>
      </>
    ),
  },
  {
    id: "our-services",
    title: "Our Services",
    body: (
      <>
        <P>
          ChessCurve provides structured chess learning experiences designed to help students develop
          their chess knowledge, strategic thinking, and gameplay skills.
        </P>
        <P>
          Our services may include live interactive classes, practice exercises, AI-based feedback,
          performance reports, assessments, tournaments, and digital learning resources. Features and
          availability may vary by program.
        </P>
      </>
    ),
  },
  {
    id: "registration-and-accounts",
    title: "Registration and Accounts",
    body: (
      <>
        <P>
          Users must provide accurate and complete information when registering for a program or
          creating an account.
        </P>
        <P>
          Parents or legal guardians are responsible for completing registration and providing
          consent where required for children. Users are responsible for maintaining the
          confidentiality of their login credentials and notifying us of any suspected unauthorised
          account access.
        </P>
      </>
    ),
  },
  {
    id: "user-responsibilities",
    title: "User Responsibilities",
    body: (
      <BulletList
        lead="Users agree to:"
        items={[
          "Provide accurate registration information.",
          "Attend classes and participate respectfully.",
          "Follow the instructions of coaches and administrators.",
          "Avoid disruptive, abusive, fraudulent, or unlawful activities.",
          "Avoid sharing account credentials or unauthorised access links.",
        ]}
      />
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    body: (
      <>
        <P>
          All website content, branding, course materials, videos, graphics, learning resources, and
          platform features owned by or licensed to ChessCurve are protected by applicable
          intellectual property laws.
        </P>
        <P>
          Users may access these materials for their personal educational use only. Copying,
          reproducing, distributing, selling, or commercially exploiting these materials without
          appropriate permission is prohibited.
        </P>
      </>
    ),
  },
  {
    id: "limitation-of-liability",
    title: "Limitation of Liability",
    body: (
      <>
        <P>
          To the extent permitted by applicable law, ChessCurve will not be liable for indirect or
          consequential losses arising from the use of our website or services.
        </P>
        <P>Nothing in these terms excludes liability that cannot legally be excluded under applicable law.</P>
      </>
    ),
  },
  {
    id: "suspension-and-termination",
    title: "Suspension and Termination",
    body: (
      <P>
        ChessCurve may suspend or terminate access to its services where necessary due to violations
        of these terms, misuse of the Platform, security concerns, or other legitimate operational
        reasons, subject to applicable law and any relevant contractual obligations.
      </P>
    ),
  },
  {
    id: "changes-to-these-terms",
    title: "Changes to These Terms",
    body: (
      <P>
        We may update these Terms &amp; Conditions from time to time. Revised terms will be published
        on this page with an updated revision date. Continued use of our services after changes take
        effect will be subject to the revised terms, where permitted by law.
      </P>
    ),
  },
  {
    id: "governing-law",
    title: "Governing Law",
    body: (
      <P>
        These Terms &amp; Conditions are subject to the laws applicable to ChessCurve and its
        operations. Any disputes will be handled by the competent courts or dispute-resolution
        authorities with jurisdiction under applicable law.
      </P>
    ),
  },
];

// Figma "Terms & Conditions" (desktop 1512 / mobile 390 frames).
export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms & Conditions"
      title="Terms &"
      accent="Conditions"
      sections={SECTIONS}
    />
  );
}
