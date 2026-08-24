export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative inline-block ${className}`}
      style={{ aspectRatio: "1111.25 / 254" }}
      aria-label="ChessCurve"
      role="img"
    >
      <img
        src="/assets/footerbar/logo/cap.svg"
        alt=""
        className="absolute"
        style={{ left: "3.217%", top: "10%", width: "8.156%", height: "22.293%" }}
      />
      <img
        src="/assets/footerbar/logo/pawn.svg"
        alt=""
        className="absolute"
        style={{ left: "2.286%", top: "23.118%", width: "11.208%", height: "66.881%" }}
      />
      <img
        src="/assets/footerbar/logo/chess-word.svg"
        alt=""
        className="absolute"
        style={{ left: "18.514%", top: "31.591%", width: "38.396%", height: "48.535%" }}
      />
      <img
        src="/assets/footerbar/logo/curve-word.svg"
        alt=""
        className="absolute"
        style={{ left: "59.048%", top: "44.744%", width: "38.202%", height: "35.377%" }}
      />
    </span>
  );
}
