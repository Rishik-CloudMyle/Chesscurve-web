import Logo from "../Logo";
import { Container, PrimaryButton } from "../ui";

const LINKS = ["Leaders", "Journey", "Program", "Coaches", "AI class room", "Pricing", "FAQs"];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 pt-6 pb-2">
      <Container>
        <div className="relative flex items-center justify-between rounded-2xl border border-line bg-white/95 py-3 pl-4 pr-3 shadow-[0_30px_15px_-14px_rgba(0,0,0,0.04),0_8px_8.5px_-4px_rgba(0,0,0,0.03)] backdrop-blur-md">
          <a href="#top" className="flex items-center gap-2">
            <Logo className="text-[26px]" />
          </a>
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center lg:flex">
            {LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}
                className="px-3 text-[15px] font-medium tracking-[-0.15px] text-navy transition-colors hover:text-orange"
              >
                {link}
              </a>
            ))}
          </nav>
          <PrimaryButton href="#final-cta" className="h-10 rounded-[10px] px-4 text-[15px] font-semibold">
            Book free demo
          </PrimaryButton>
        </div>
      </Container>
    </header>
  );
}
