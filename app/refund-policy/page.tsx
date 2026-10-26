import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import BrandDetails from "@/components/legal/BrandDetails";
import { A, P, type LegalSection } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  alternates: { canonical: "/refund-policy" },
  title: "Cancellation, Rescheduling & Refund Policy — ChessCurve",
  description:
    "How cancellations, rescheduling, missed classes, the 14-day money-back request and other refunds work for paid ChessCurve programmes.",
};

const EMAIL = <A href="mailto:admin@chesscurve.com">admin@chesscurve.com</A>;
const PHONE = <A href="tel:+918106068181">+91 81060 68181</A>;

const SECTIONS: LegalSection[] = [
  {
    id: "scope-and-precedence",
    title: "Scope and precedence",
    body: (
      <>
        <P>
          This policy applies to paid programmes sold under the brand named on this document. The
          programme page, checkout screen, written offer and enrolment confirmation should clearly
          disclose the applicable refund conditions before payment.
        </P>
        <P>
          Where a specific offer or written programme agreement gives a more favourable refund
          right, it will apply subject to applicable law. Nothing in this policy limits mandatory
          consumer remedies.
        </P>
      </>
    ),
  },
  {
    id: "14-day-money-back",
    title: "14-calendar-day money-back request if the learner does not continue",
    body: (
      <>
        <P>
          Company policy: an eligible learner may request a refund if the learner decides not to
          continue or return to the programme within 14 calendar days from the first scheduled paid
          class or programme start date, whichever occurs first. The parent/guardian or adult
          learner should email the relevant brand contact within that 14-day period.
        </P>
        <P>
          The request should include the learner/customer name, registered email or phone,
          enrolment/order ID, program name, payment reference and a clear statement that the learner
          will not continue/return and is requesting the 14-day money-back refund.
        </P>
        <P>
          For an eligible request made within the 14-day period, the Company will refund the
          programme fee paid, subject only to deductions or exclusions that were clearly disclosed
          before purchase, are permitted by law and do not contradict an advertised money-back
          guarantee. No hidden restriction should be added after purchase.
        </P>
        <P>
          The Company should acknowledge the request and confirm approval or explain the reason for
          any refusal in writing. Non-attendance by itself may not notify the Company of a
          cancellation; the customer should send the request within the stated window. Statutory
          rights for deficient, misrepresented or undelivered services remain unaffected.
        </P>
      </>
    ),
  },
  {
    id: "after-the-14-day-window",
    title: "Requests after the 14-day window",
    body: (
      <>
        <P>
          After the 14-day period, completed classes, completed assessments and
          consumed/delivered/Non delivered digital services/Payment are not refundable unless the
          specific program terms, the Company or applicable law provides otherwise.
        </P>
        <P>
          The Company may, at its discretion, consider a partial refund, transfer or account credit
          where the programme terms allow it. Any decision must be applied fairly and consistently
          with the terms disclosed before payment and applicable law.
        </P>
      </>
    ),
  },
  {
    id: "cancellation-rescheduling-and-missed-classes",
    title: "Cancellation, rescheduling and missed classes",
    body: (
      <>
        <P>
          Cancellation requests should be sent to the official brand email as early as possible.
          The date the request is received should be recorded.
        </P>
        <P>
          Rescheduling or make-up classes depend on coach, batch and calendar availability. Missed
          classes do not automatically create unlimited make-up sessions or a cash refund outside the
          applicable refund entitlement. Any notice period or limit must be disclosed before
          purchase.
        </P>
        <P>
          If the Company cancels a class, it should offer a replacement session or reasonable
          alternative. If the Company cancels a programme permanently or is materially unable to
          deliver the paid service, it will offer an appropriate replacement, transfer, credit or
          refund consistent with the contract and applicable law.
        </P>
      </>
    ),
  },
  {
    id: "duplicate-failed-or-incorrect-payments",
    title: "Duplicate, failed or incorrect payments",
    body: (
      <>
        <P>
          Customers/Students should report duplicate, failed or incorrect transactions promptly with
          the transaction ID, date, amount and proof of payment. Once validated, excess or erroneous
          payments will be returned through the original payment method or another lawful method.
        </P>
        <P>
          Approved refunds will be initiated within the time required by applicable law and
          payment-system rules. The actual credit date may depend on the bank, card network, UPI
          provider or payment gateway. The Company should keep a record of the refund initiation and
          reference.
        </P>
      </>
    ),
  },
  {
    id: "fraud-prevention-and-statutory-rights",
    title: "Fraud prevention and statutory rights",
    body: (
      <>
        <P>
          Fraudulent transactions or knowingly false refund claims may be investigated. This does
          not prevent a customer from making a genuine claim or using statutory consumer remedies.
        </P>
        <P>
          The Consumer Protection Act, 2019 and applicable rules may provide remedies for deficient
          service, misleading representations, unfair trade practices or other legally recognised
          grounds. This policy is not a waiver of those rights.
        </P>
      </>
    ),
  },
  {
    id: "how-to-request-a-refund",
    title: "How to request a refund",
    body: (
      <>
        <P>
          Email the relevant brand contact and use the subject line &ldquo;Refund Request &ndash;
          [Learner Name] &ndash; [Enrolment/Order ID]&rdquo;. Include the payment reference, program,
          date of first scheduled paid class/programme start and a short explanation.
        </P>
        <P>
          Brand contact for this policy: {EMAIL}. Phone: {PHONE}. If the request is not resolved, it
          may be escalated under the brand&rsquo;s{" "}
          <A href="/grievance-redressal">Grievance Redressal Policy</A>.
        </P>
      </>
    ),
  },
];

// Figma "Refund Policy" frame (desktop 1512 / mobile 390); copy from the
// "Cancellation, Rescheduling & Refund Policy" document.
export default function RefundPolicyPage() {
  return (
    <LegalPage
      eyebrow="Refund Policy"
      title="Cancellation, Rescheduling &"
      accent="Refund Policy"
      preface={<BrandDetails />}
      sections={SECTIONS}
    />
  );
}
