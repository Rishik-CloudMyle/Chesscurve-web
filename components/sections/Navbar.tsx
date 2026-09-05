"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "../Logo";
import PageGrid from "../PageGrid";

// Figma "Navbar" (node 5538:8323) — desktop is a 1328-max pill with centred
// links; mobile (node 5452:1030) is a compact pill: logo left, hamburger
// right, links behind a dropdown. Order is Journey, Program, Why ChessCurve,
// AI classroom, Pricing, FAQs. Section links are bare `#id` so Lenis' anchor
// handler gives them a smooth scroll and the −92px sticky offset on the
// landing page; from another route they become `/#id` (see below). "Program"
// and "Why ChessCurve" (→ /about) are their own routes.
const SECTION_LINKS = [
  { label: "Journey", hash: "struggle" },
  { label: "AI classroom", hash: "ai-classroom" },
  { label: "Pricing", hash: "pricing" },
  { label: "FAQs", hash: "faqs" },
];

const PAGE_LINKS = ["/about", "/program"];

const CTA_BG =
  "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%), linear-gradient(90deg, #ff6800, #ff6800)";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const onLanding = pathname === "/";

  // On `/` keep bare `#id` (Lenis handles the smooth scroll + offset); elsewhere
  // point back at the landing page. "Program" is inserted as its own route.
  const LINKS = [
    SECTION_LINKS[0], // Journey
    { label: "Program", href: "/program" },
    { label: "Why ChessCurve", href: "/about" },
    ...SECTION_LINKS.slice(1), // AI classroom, Pricing, FAQs
  ].map((l) =>
    "href" in l ? l : { label: l.label, href: `${onLanding ? "" : "/"}#${l.hash}` },
  );
  const isActive = (href: string) => PAGE_LINKS.includes(href) && pathname === href;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-[#fcfcfc]">
      <div className="relative pt-4 sm:pt-6">
        <PageGrid chessboardTop={24} topRule bottomRule />

        <div className="relative mx-auto w-full max-w-[1328px] lg:w-[87.8%] px-4 sm:px-6">
          <div className="px-0 py-2 sm:px-4">
            <div className="relative flex items-center justify-between rounded-[16px] border border-[#e6e6e6] bg-white py-2.5 pl-3 pr-2.5 shadow-[0px_30px_15px_rgba(0,0,0,0.02),0px_8px_8.5px_rgba(0,0,0,0.02)] sm:py-3 sm:pl-4 sm:pr-3">
              <a
                href={onLanding ? "#top" : "/"}
                className="flex h-9 w-[150px] shrink-0 items-center sm:h-10 sm:w-[175px]"
                aria-label="ChessCurve — home"
              >
                <Logo className="h-9 w-[150px] sm:h-10 sm:w-[175px]" />
              </a>

              <nav className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center lg:flex">
                {LINKS.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`whitespace-nowrap px-3 py-1 text-[15px] font-normal leading-5 transition-colors hover:text-[#ff6800] ${
                      isActive(l.href) ? "text-[#ff6800]" : "text-[#0b0b0b]"
                    }`}
                  >
                    {l.label}
                  </a>
                ))}
              </nav>

              <a
                href="#final-cta"
                className="hidden shrink-0 rounded-[10px] border border-white/[0.12] px-4 py-2.5 text-[15px] font-semibold leading-5 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99] lg:inline-flex"
                style={{ backgroundImage: CTA_BG }}
              >
                Reserve my place
              </a>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-[#e6e6e6] bg-white text-[#00063d] transition-colors hover:bg-[#fafafa] lg:hidden"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  {open ? (
                    <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  ) : (
                    <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  )}
                </svg>
              </button>
            </div>

            {open && (
              <div className="absolute inset-x-0 top-full z-50 px-0 sm:px-4 lg:hidden">
                <div className="mt-2 flex flex-col gap-1 rounded-[16px] border border-[#e6e6e6] bg-white p-3 shadow-[0px_30px_15px_rgba(0,0,0,0.04),0px_8px_8.5px_rgba(0,0,0,0.04)]">
                  {LINKS.map((l) => (
                    <a
                      key={l.label}
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      className={`rounded-[10px] px-3 py-2.5 text-[15px] font-normal leading-5 transition-colors hover:bg-[#fafafa] hover:text-[#ff6800] ${
                        isActive(l.href) ? "text-[#ff6800]" : "text-[#0b0b0b]"
                      }`}
                    >
                      {l.label}
                    </a>
                  ))}
                  <a
                    href="#final-cta"
                    onClick={() => setOpen(false)}
                    className="mt-1 flex items-center justify-center rounded-[10px] border border-white/[0.12] px-4 py-3 text-[15px] font-semibold leading-5 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316]"
                    style={{ backgroundImage: CTA_BG }}
                  >
                    Reserve my place
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
