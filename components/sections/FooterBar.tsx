import Logo from "../Logo";

export default function FooterBar() {
  return (
    <div className="relative flex items-center justify-center overflow-hidden bg-white py-14">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "url(/assets/footerbar/chess-pattern.svg)",
          backgroundRepeat: "repeat",
          backgroundSize: "80px 80px",
        }}
      />
      <Logo className="relative text-4xl opacity-90 sm:text-5xl" />
    </div>
  );
}
