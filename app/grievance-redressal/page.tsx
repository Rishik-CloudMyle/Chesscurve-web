import type { Metadata } from "next";
import LegalPage from "@/components/legal/LegalPage";
import { A, DetailsCard, P, type LegalSection } from "@/components/legal/LegalContent";

export const metadata: Metadata = {
  title: "Grievance Redressal Policy — ChessCurve",
  description:
    "How parents, learners, customers, schools, colleges, coaches, vendors and suppliers can raise a complaint with ChessCurve, and how it is acknowledged, investigated and resolved.",
};

const EMAIL = <A href="mailto:admin@chesscurve.com">admin@chesscurve.com</A>;
const PHONE = <A href="tel:+918106068181">+91 81060 68181</A>;
const ADDRESS =
  "H. No. 2-22, Sivalayam Street, Varidhanam, Varidhanam Post, Palakollu (Mdl), West Godavari, Andhra Pradesh – 534260, India";

const DETAILS = [
  { label: "Legal Entity", value: "ChessCurve School of Excellence Private Limited" },
  { label: "Website", value: <A href="https://www.chesscurve.com">www.chesscurve.com</A> },
  { label: "Email", value: EMAIL },
];

const SECTIONS: LegalSection[] = [
  {
    id: "purpose",
    title: "Purpose and Who May Complain",
    body: (
      <>
        <P>
          This policy provides a fair process for parents, learners, customers, schools, colleges,
          coaches, vendors and suppliers to raise issues concerning the relevant brand&rsquo;s
          programmes, website, payments, service delivery or commercial relationship.
        </P>
        <P>
          Complaints may concern billing, invoices, refunds, class schedules, attendance,
          coaching/service quality, conduct, accessibility, privacy, child safety, platform access,
          marketing, vendor delivery or contract performance.
        </P>
      </>
    ),
  },
  {
    id: "official-brand-contact",
    title: "Official Brand Contact",
    body: (
      <>
        <P>
          Submit a complaint to the brand email shown on this document. Phone: {PHONE}. Postal
          address: {ADDRESS}.
        </P>
        <P>
          ChessCurve complaints must be sent to {EMAIL} and tracked under the CC-GRV-YYYY-0001
          format. These are reference formats; the Company must assign the actual year and serial
          number in its complaint register.
        </P>
      </>
    ),
  },
  {
    id: "information-to-include",
    title: "Information to Include",
    body: (
      <>
        <P>
          Provide the complainant&rsquo;s name, registered email/phone, learner/customer or
          institution/vendor name, enrolment/order/contract/invoice reference, relevant dates, a
          clear description of the issue, the outcome requested and supporting screenshots or
          documents where available.
        </P>
        <P>
          Do not share email passwords, full payment-card details or unnecessary sensitive personal
          information. Mark urgent child-safety, harassment, security or personal-data incidents as
          &ldquo;URGENT&rdquo;.
        </P>
      </>
    ),
  },
  {
    id: "grievance-officer",
    title: "Grievance Officer",
    body: (
      <>
        <P>
          Grievance Officer: Chandrashekar, Designated Grievance Officer, ChessCurve School of
          Excellence Private Limited.
        </P>
        <P>
          The relevant brand email and phone should be monitored and routed to the officer or
          authorised grievance team.
        </P>
      </>
    ),
  },
  {
    id: "acknowledgement-and-resolution",
    title: "Acknowledgement and Resolution",
    body: (
      <>
        <P>
          The Company will acknowledge consumer complaints within 48 working hours and endeavor to
          redress them within one month where the Consumer Protection (E-Commerce) Rules, 2020 or
          other applicable law requires those timeframes.
        </P>
        <P>
          Internal service targets are acknowledgement within one business day and routine
          resolution within 7–15 business days where reasonably possible. These are service targets
          only and do not replace or reduce any statutory deadline or consumer right.
        </P>
        <P>
          If investigation depends on a payment provider, school/college, supplier, coach or other
          third party, the Company should update the complainant on progress and explain any delay.
        </P>
      </>
    ),
  },
  {
    id: "investigation-escalation-and-records",
    title: "Investigation, Escalation and Records",
    body: (
      <>
        <P>
          The Company may review relevant enrolment, attendance, payment, communication, platform or
          contract records, limiting access to personnel who need the information. Complaints should
          be logged with date received, category, assigned owner, reference number, action taken,
          response date and closure status.
        </P>
        <P>
          If the issue is not resolved at first level, it may be escalated to management or the
          Grievance Officer. Serious safeguarding, fraud or data incidents may be escalated to
          parents/guardians, professional advisers, regulators or competent authorities where
          required or appropriate.
        </P>
        <P>
          School, college, vendor and supplier complaints should quote the applicable purchase
          order, contract, invoice or service reference. Any contractual escalation process in a
          signed agreement also applies.
        </P>
      </>
    ),
  },
  {
    id: "fair-treatment-and-external-redress",
    title: "Fair Treatment and External Redress",
    body: (
      <>
        <P>
          Good-faith complaints will be handled fairly and without retaliation. This policy does not
          prevent access to the National Consumer Helpline, a competent Consumer Commission,
          regulator, Data Protection Board or other authority where available and applicable.
        </P>
        <P>
          Complaint information will be handled confidentially on a need-to-know basis, subject to
          lawful disclosure and investigation requirements.
        </P>
      </>
    ),
  },
];

// Same frame as the Privacy / Terms / Refund pages; no separate Figma design.
export default function GrievanceRedressalPage() {
  return (
    <LegalPage
      eyebrow="Grievance Redressal"
      title="Grievance Redressal"
      accent="Policy"
      intro="Customer, parent, learner, institutional and supplier complaint process."
      preface={
        <DetailsCard
          rows={DETAILS}
          footnote={
            <>
              <span className="font-medium text-[#0b0b0b]">Brand scope:</span> This document applies
              specifically to ChessCurve. Customer and grievance requests for this brand must use{" "}
              {EMAIL}.
            </>
          }
        />
      }
      sections={SECTIONS}
    />
  );
}
