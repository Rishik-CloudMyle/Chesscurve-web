import PageGrid from "../PageGrid";

/* Figma "Slider section" (node 917:3802), 1512 × 68. */
export default function CopyRights() {
  return (
    <section className="relative bg-[#fcfcfc] py-6">
      <PageGrid chessboard={false} bottomRule />
      <div className="relative mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-6">
        <p className="text-center text-[12px] leading-5 tracking-[-0.12px] text-[#80839e]">
          © 2026 ChessCurve School of Excellence Pvt. Ltd. All Rights Reserved.
        </p>
      </div>
    </section>
  );
}
