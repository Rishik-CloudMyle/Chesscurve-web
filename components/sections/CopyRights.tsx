import PageGrid from "../PageGrid";

/* Figma "Copy Rights section" — desktop 5648:48584 (border-t/b, py-24, 12px
   #404040 centred) and mobile I5671:105577;5648:48589 (56 tall → py-16). */
export default function CopyRights() {
  return (
    <section className="relative border-y border-[#e6e6e6] bg-[#fcfcfc] py-4 lg:py-6">
      <PageGrid chessboard={false} mobileGutter />
      <div className="relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] lg:px-6">
        {/* two lines with breathing room: copyright, then the design credit */}
        <div className="flex flex-col items-center gap-2 text-center text-[12px] leading-[18px] text-[#404040]">
          <p>© 2026 ChessCurve School of Excellence Pvt. Ltd. All Rights Reserved.</p>
          <p>
            Designed by{" "}
            <a
              href="https://cloudmyle.com/"
              target="_blank"
              rel="noopener"
              className="font-medium text-[#0b0b0b] underline decoration-[#0b0b0b]/30 underline-offset-2 transition-colors hover:text-[#ff6800] hover:decoration-[#ff6800]"
            >
              CloudMyle
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
