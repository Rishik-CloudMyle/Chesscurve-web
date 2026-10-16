import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { BulletList, P, type LegalSection } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: "Refund Policy — ChessCurve",
  description:
    "The conditions under which refunds may be requested for ChessCurve programs, classes, and other paid services.",
};

const SECTIONS: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    body: (
      <>
        <P>
          At ChessCurve, we aim to provide a valuable and engaging chess learning experience. This
          Refund Policy explains the conditions under which refunds may be requested for our
          programs, classes, and other paid services.
        </P>
        <P>
          By purchasing a ChessCurve program or service, you acknowledge this policy and the
          applicable terms communicated during enrolment.
        </P>
      </>
    ),
  },
  {
    id: "refund-eligibility",
    title: "Refund Eligibility",
    body: (
      <>
        <P>
          Refund eligibility depends on the program purchased, the services already provided, and the
          specific refund terms communicated at the time of enrolment.
        </P>
        <P>
          Users should review the relevant program details and refund conditions before completing
          payment.
        </P>
      </>
    ),
  },
  {
    id: "refund-requests",
    title: "Refund Requests",
    body: (
      <>
        <BulletList
          lead="To request a refund, users should contact ChessCurve through the official contact channels and provide the following information:"
          items={[
            "Student or registered user's name.",
            "Registered email address or phone number.",
            "Program or service purchased.",
            "Payment or transaction reference.",
            "Reason for the refund request.",
          ]}
        />
        <P>
          Our team may request additional information where reasonably necessary to review the
          request.
        </P>
      </>
    ),
  },
  {
    id: "cancellation-by-chesscurve",
    title: "Cancellation by ChessCurve",
    body: (
      <P>
        If ChessCurve cancels a paid program or is unable to deliver a service for which payment has
        been made, we will communicate the available options and provide an appropriate refund or
        alternative remedy in accordance with the applicable enrolment terms and law.
      </P>
    ),
  },
  {
    id: "duplicate-or-incorrect-payments",
    title: "Duplicate or Incorrect Payments",
    body: (
      <>
        <P>
          If a user is charged more than once for the same transaction or experiences a verified
          payment error, they should contact us with the relevant transaction details.
        </P>
        <P>Verified duplicate payments or incorrect charges will be reviewed and addressed appropriately.</P>
      </>
    ),
  },
  {
    id: "refund-processing",
    title: "Refund Processing",
    body: (
      <>
        <P>
          Once a refund is approved, it will be processed through the original payment method
          wherever possible.
        </P>
        <P>
          The time taken for the refund to appear in the user&apos;s account may depend on the
          payment provider, bank, or financial institution.
        </P>
        <P>ChessCurve will communicate any relevant updates regarding the refund request.</P>
      </>
    ),
  },
  {
    id: "non-refundable-situations",
    title: "Non-Refundable Situations",
    body: (
      <BulletList
        lead="Unless otherwise required by applicable law or expressly stated in the relevant program terms, refunds may not be available for:"
        items={[
          "Classes or services already delivered.",
          "Learning materials or benefits already accessed.",
          "Missed classes due to the student's absence.",
          "Change of mind after access to a program has been provided.",
        ]}
      />
    ),
  },
  {
    id: "changes-to-this-policy",
    title: "Changes to This Policy",
    body: (
      <>
        <P>
          ChessCurve may update this Refund Policy when necessary. Changes will be published on this
          page with an updated revision date.
        </P>
        <P>
          The policy and terms applicable to a purchase will be interpreted consistently with
          applicable law and any specific commitments made at the time of enrolment.
        </P>
      </>
    ),
  },
  {
    id: "contact-us",
    title: "Contact Us",
    body: (
      <P>
        For refund requests or questions regarding this policy, please contact ChessCurve through our
        official website.
      </P>
    ),
  },
];

// Figma "Refund Policy" (desktop 1512 / mobile 390 frames).
export default function RefundPolicyPage() {
  return (
    <LegalPage
      eyebrow="Refund Policy"
      title="Refund"
      accent="Policy"
      sections={SECTIONS}
    />
  );
}
