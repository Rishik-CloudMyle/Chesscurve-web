import Logo from "../Logo";

/* Figma mobile "BG Pattern" (node 5452:2217) — a full-width brand band at the
   very bottom of the mobile page, below the footer: faint 160px chessboard, a
   top hairline and the ChessCurve logo centred. Hidden on lg+. */

const CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23f0f0f0'/%3E%3Crect y='80' width='80' height='80' fill='%23f0f0f0'/%3E%3C/svg%3E\")";

export default function MobileBrandBand() {
  return (
    <div
      className="relative flex items-center justify-center border-t border-[#e6e6e6] bg-[#fcfcfc] py-10 lg:hidden"
      style={{ backgroundImage: CHESS, backgroundSize: "160px 160px", backgroundPosition: "left top" }}
    >
      <Logo className="h-[52px] w-[228px]" />
    </div>
  );
}
