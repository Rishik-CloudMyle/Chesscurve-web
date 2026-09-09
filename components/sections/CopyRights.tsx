import PageGrid from "../PageGrid";

/* Figma "Copy Rights section" — desktop 5648:48584 (border-t/b, py-24, 12px
   #404040 centred) and mobile I5671:105577;5648:48589 (56 tall → py-16). */
export default function CopyRights() {
  return (
    <section className="relative border-y border-[#e6e6e6] bg-[#fcfcfc] py-4 lg:py-6">
      <PageGrid chessboard={false} mobileGutter />
      <div className="relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] lg:px-6">
        <p className="text-center text-[12px] leading-3 text-[#404040]">
          © 2026 ChessCurve School of Excellence Pvt. Ltd. All Rights Reserved.
        </p>
      </div>
    </section>
  );
}
