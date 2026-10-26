import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { BulletList, P, type LegalSection } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy — ChessCurve",
  description:
    "Learn how ChessCurve collects, uses, and protects your personal information to ensure a safe and trusted learning experience.",
};

const SECTIONS: LegalSection[] = [
  {
    id: "consent",
    title: "Consent",
    body: (
      <>
        <P>
          ChessCurve (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates the website and
          provides chess education through structured programs, online classes, digital learning
          tools, and related services.
        </P>
        <P>
          This Privacy Policy explains what information we collect, how we use it, and how users can
          manage their personal information. By using our website or services, you agree to the
          practices described in this policy. For children, parental or guardian consent will be
          obtained where required by applicable law.
        </P>
      </>
    ),
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    body: (
      <>
        <P>
          To provide our services, we may collect information that users submit through registration
          forms, accounts, and other interactions with our Platform.
        </P>
        <BulletList
          lead="This may include:"
          items={[
            "Parent and student names, email addresses, phone numbers, and age.",
            "Chess skill level, FIDE rating, preferred language, and program selection.",
            "Student attendance, game activity, assessments, and learning progress.",
            "Account and transaction information, where applicable.",
            "Technical information such as IP address, browser type, device information, and website usage.",
          ]}
        />
        <P>
          We use this information to manage registrations, deliver chess training, provide
          AI-powered feedback, track student progress, and improve our services.
        </P>
      </>
    ),
  },
  {
    id: "childrens-privacy",
    title: "Children’s Privacy",
    body: (
      <>
        <P>
          ChessCurve provides educational services for young chess learners. We take children&rsquo;s
          privacy seriously and obtain parental or guardian consent where required by applicable law.
        </P>
        <P>
          Parents or guardians may contact us to request access to, correction of, or deletion of
          their child&rsquo;s personal information, subject to applicable legal requirements.
        </P>
      </>
    ),
  },
  {
    id: "data-sharing-and-security",
    title: "Data Sharing and Security",
    body: (
      <>
        <P>
          We do not sell personal information. We may share relevant information with trusted service
          providers that help us operate our website, process payments, conduct online classes, or
          provide educational and AI-powered services.
        </P>
        <P>
          We take reasonable measures to protect personal information against unauthorised access,
          loss, misuse, or disclosure. However, no method of online transmission or electronic
          storage is completely secure.
        </P>
      </>
    ),
  },
  {
    id: "your-rights",
    title: "Your Personal Information Rights",
    body: (
      <>
        <P>
          Users may request access to, correction of, or deletion of their personal information, and
          may withdraw consent where applicable under the law.
        </P>
        <P>
          Parents or guardians may exercise relevant rights on behalf of their children. Requests can
          be submitted through our official contact channels. Certain information may be retained
          where required by law.
        </P>
      </>
    ),
  },
  {
    id: "changes-to-this-policy",
    title: "Changes to the Privacy Policy",
    body: (
      <P>
        We reserve the right to update this Privacy Policy when necessary. Any changes will be
        published on this page with an updated revision date. We encourage users to review this
        policy periodically.
      </P>
    ),
  },
];

// Figma "Privacy Policy" (desktop 1512 / mobile 390 frames).
export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy Policy"
      title="Privacy"
      accent="Policy"
      intro="Your privacy matters to us. Learn how ChessCurve collects, uses, and protects your personal information to ensure a safe and trusted learning experience."
      sections={SECTIONS}
    />
  );
}
