import { A, DetailsCard } from "./LegalContent";

/**
 * The company-details block that heads every ChessCurve policy document
 * (Terms, Grievance Redressal, Refund). Phone, CIN, GSTIN, registered office
 * and the version line are left out on request; the Grievance page's own
 * section 2 still gives the phone and postal address for complaints.
 */
export default function BrandDetails() {
  const email = <A href="mailto:admin@chesscurve.com">admin@chesscurve.com</A>;
  return (
    <DetailsCard
      rows={[
        { label: "Legal Entity", value: "ChessCurve School of Excellence Private Limited" },
        { label: "Website", value: <A href="https://www.chesscurve.com">www.chesscurve.com</A> },
        { label: "Email", value: email },
      ]}
      footnote={
        <>
          <span className="font-medium text-[#0b0b0b]">Brand scope:</span> This document applies
          specifically to ChessCurve. Customer and grievance requests for this brand must use {email}.
        </>
      }
    />
  );
}
