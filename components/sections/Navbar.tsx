import Logo from "../Logo";
import PageGrid from "../PageGrid";

// Figma "Navbar" (node 647:1463). Section is 1512 × 104; nav content is a
// 1328-max container, and the nav pill sits on the page chessboard band that
// starts 24px down (below the section's 24px top padding).
const LINKS = [
  { label: "Leaders", href: "#leaders" },
  { label: "Journey", href: "#journey" },
  { label: "Program", href: "#programs" },
  { label: "Coaches", href: "#coaches" },
  { label: "AI class room", href: "#ai-classroom" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQs", href: "#faq" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-[#fcfcfc]">
      <div className="relative pt-6">
        <PageGrid chessboardTop={24} topRule bottomRule />

        <div className="relative mx-auto w-full max-w-[1328px] px-6">
          <div className="px-4 py-2">
            <div className="relative flex items-center justify-between rounded-[16px] border border-[#e5e5e5] bg-white py-3 pl-4 pr-3 shadow-[0px_68px_20.5px_rgba(0,0,0,0.01),0px_30px_15px_rgba(0,0,0,0.02),0px_8px_8.5px_rgba(0,0,0,0.02)]">
              <a href="#top" className="flex h-10 w-[175px] shrink-0 items-center" aria-label="ChessCurve — home">
                <Logo className="h-10 w-[175px]" />
              </a>

              <nav className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center">
                {LINKS.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className="whitespace-nowrap px-3 text-[15px] font-medium leading-5 tracking-[-0.15px] text-[#00063d] transition-colors hover:text-[#ff6800]"
                  >
                    {l.label}
                  </a>
                ))}
              </nav>

              <a
                href="#final-cta"
                className="shrink-0 rounded-[10px] border border-white/[0.12] px-4 py-2.5 text-[15px] font-semibold leading-5 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99]"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%), linear-gradient(90deg, #ff6800, #ff6800)",
                }}
              >
                Book free demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
