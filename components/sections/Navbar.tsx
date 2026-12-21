"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Logo from "../Logo";
import PageGrid from "../PageGrid";
import LeadCTA from "../LeadCTA";
import AnnouncementBar from "./AnnouncementBar";
import MegaMenu from "../nav/MegaMenu";
import { MENUS } from "../nav/menus";

// Figma "Navbar" (node 5538:8323) — desktop is a 1328-max pill; mobile
// (node 5452:1030) is a compact pill: logo left, hamburger right, links behind
// a dropdown. Styling (pill, padding, type) follows the Figma node; the link
// set stays the site's own (Home, Why ChessCurve, Program, AI classroom,
// FAQs — Pricing was removed at the client's request). Section links are bare `#id` so Lenis' anchor handler gives
// them a smooth scroll and the −92px sticky offset on the landing page; from
// another route they become `/#id` (see below). Only "Why ChessCurve"
// (→ /about) is a separate route — Program targets the landing page's own
// section.
const CTA_BG =
  "linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0) 100%), linear-gradient(90deg, #ff6800, #ff6800)";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null); // drawer: expanded submenu
  const pathname = usePathname();
  const onLanding = pathname === "/";

  const LINKS = [
    { label: "Home", href: onLanding ? "#top" : "/" },
    { label: "About Us", href: "/about" },
    { label: "Program", href: "/program" },
    { label: "Technologies", href: "/technology" },
    { label: "Game Zone", href: "/gamezone" },
    { label: "Why ChessCurve", href: "/why-chesscurve" },
    { label: "Contact Us", href: "/contact" },
  ];

  const isActive = (href: string) => {
    if (href === "#top" || href === "/") return onLanding;
    if (href === "/program") return pathname === "/program";
    if (href === "/about") return pathname === "/about";
    if (href === "/why-chesscurve") return pathname === "/why-chesscurve";
    if (href === "/technology") return pathname === "/technology";
    if (href === "/gamezone") return pathname === "/gamezone";
    if (href === "/contact") return pathname === "/contact";
    return false;
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    // the drawer is full-height, so the page behind it must not scroll
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    // The offer strip rides in the pinned header, so it stays in view while
    // scrolling (client request). Every scroll offset that clears the header
    // (SmoothScroll, globals.css scroll-margin, legal pages, Cheeku) includes
    // its 36px.
    <header className="sticky top-0 z-40 bg-[#fcfcfc]">
      <AnnouncementBar />
      <div className="relative pt-4 sm:pt-6">
        <PageGrid chessboardTop={24} topRule bottomRule mobileGutter />
        {/* the chessboard strip paints over PageGrid's bottom rule inside the column, so the
           line stopped at both rails — redraw it across the full width, on top */}
        <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-px bg-[#e6e6e6]" />

        <div className="relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] sm:px-6">
          <div className="px-2 py-1 sm:px-4 sm:py-2">
            <div className="relative flex items-center justify-between rounded-[16px] border border-[#e6e6e6] bg-white py-2 pl-3 pr-2 shadow-[0px_30px_15px_rgba(0,0,0,0.02),0px_8px_8.5px_rgba(0,0,0,0.02)] sm:py-3 sm:pl-4 sm:pr-3">
              <a
                href={onLanding ? "#top" : "/"}
                className="flex w-[150px] shrink-0 items-center sm:w-[175px]"
                aria-label="ChessCurve — home"
              >
                <Logo className="w-full" />
              </a>

              {/* In-flow and centred in the space between the logo and the CTA.
                 It used to be absolutely centred on the pill, which ignores
                 those two and lets the links ride over them once the set grows
                 or the viewport narrows. */}
              <nav className="relative hidden min-w-0 flex-1 items-center justify-center px-4 xl:flex">
                {LINKS.map((l) => {
                  const menu = MENUS[l.href === "#top" ? "/" : l.href];
                  const link = (
                    <a
                      href={l.href}
                      aria-current={isActive(l.href) ? "page" : undefined}
                      aria-haspopup={menu ? "true" : undefined}
                      className={`nav-link relative inline-flex items-center gap-1 whitespace-nowrap rounded-[8px] px-3 py-1.5 text-[15px] font-normal leading-5 transition-colors hover:text-[#ff6800] ${
                        isActive(l.href) ? "bg-[#fff8ec] text-[#ff6800]" : "text-[#0b0b0b]"
                      }`}
                    >
                      {l.label}
                      {menu && (
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden className="transition-transform duration-200 group-hover:rotate-180">
                          <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </a>
                  );
                  return menu ? (
                    // static wrapper: the panel positions against the whole nav row
                    <div key={l.label} className="group">
                      {link}
                      <MegaMenu menu={menu} onPage={pathname === menu.page} />
                    </div>
                  ) : (
                    <span key={l.label}>{link}</span>
                  );
                })}
              </nav>

              {/* Figma Button: px-16 py-8 + inner Text p-2 → 18px / 10px effective */}
              <LeadCTA plan="navbar" className="hidden shrink-0 rounded-[10px] border border-white/[0.12] px-[18px] py-2.5 text-[15px] font-semibold leading-5 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99] xl:inline-flex" style={{ backgroundImage: CTA_BG }}>
                Book Your Demo
              </LeadCTA>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-[#e6e6e6] bg-white text-[#00063d] transition-colors hover:bg-[#fafafa] xl:hidden"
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

            {/* Full-height drawer — Figma "Open Drawer" (node 5538:13923).
               This was a small dropdown hanging off the pill with no animation,
               no scrim, no outside-click close and no scroll lock; every other
               overlay in the app has all four. */}
            {open && (
              <div className="fixed inset-0 z-50 xl:hidden">
                <div
                  className="absolute inset-0 bg-[#1a1a1a]/40 animate-[modal-fade_0.2s_ease-out]"
                  onClick={() => setOpen(false)}
                  aria-hidden
                />

                <div
                  role="dialog"
                  aria-modal="true"
                  aria-label="Menu"
                  className="absolute inset-0 flex animate-[drawer-in_0.25s_cubic-bezier(0.22,1,0.36,1)] flex-col bg-white"
                >
                  <div className="flex shrink-0 items-center justify-between border-b border-[#e6e6e6] px-3 py-2">
                    <a
                      href={onLanding ? "#top" : "/"}
                      onClick={() => setOpen(false)}
                      className="flex w-[140px] shrink-0 items-center"
                      aria-label="ChessCurve — home"
                    >
                      <Logo className="w-full" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close menu"
                      className="flex size-9 items-center justify-center rounded-[10px] border border-[#e6e6e6] bg-white text-[#0b0b0b] transition-colors active:bg-[#f5f5f5]"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </button>
                  </div>

                  <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 py-6">
                    <nav className="relative z-10 flex flex-col gap-2">
                      {LINKS.map((l) => {
                        const menu = MENUS[l.href === "#top" ? "/" : l.href];
                        const expanded = sub === l.href;
                        return (
                          <div key={l.label}>
                            <div className="flex items-center">
                              <a
                                href={l.href}
                                onClick={() => setOpen(false)}
                                aria-current={isActive(l.href) ? "page" : undefined}
                                className={`flex-1 rounded-[10px] p-3 text-[14px] font-normal leading-[18px] transition-colors active:bg-[#f5f5f5] ${
                                  isActive(l.href) ? "bg-[#fff8ec] text-[#ff6800]" : "text-[#0b0b0b]"
                                }`}
                              >
                                {l.label}
                              </a>
                              {menu && (
                                <button
                                  type="button"
                                  onClick={() => setSub(expanded ? null : l.href)}
                                  aria-expanded={expanded}
                                  aria-label={`${expanded ? "Hide" : "Show"} ${l.label} sections`}
                                  className="flex size-10 items-center justify-center rounded-[10px] text-[#0b0b0b] active:bg-[#f5f5f5]"
                                >
                                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden className={`transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}>
                                    <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </button>
                              )}
                            </div>
                            {menu && (
                              <div className={`grid transition-[grid-template-rows] duration-300 ${expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                                <ul className="overflow-hidden">
                                  {menu.items.map((it) => (
                                    <li key={it.id}>
                                      <a
                                        href={pathname === menu.page ? `#${it.id}` : `${menu.page}#${it.id}`}
                                        onClick={() => setOpen(false)}
                                        className="ml-3 flex items-center gap-2.5 rounded-[10px] border-l-2 border-[#ffe3cc] py-2 pl-3 pr-2 text-[13px] text-[#3a3a3a] active:bg-[#fff6ee]"
                                      >
                                        <img src={it.icon} alt="" aria-hidden className="size-4 object-contain" />
                                        {it.label}
                                      </a>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </nav>

                    <img decoding="async"
                      src="/assets/nav/drawer-graduate.webp"
                      alt=""
                      aria-hidden
                      className="pointer-events-none absolute bottom-0 right-0 w-[226px] max-w-[58%]"
                    />
                  </div>

                  <div className="shrink-0 border-t border-[#e6e6e6] p-4">
                    <LeadCTA
                      plan="navbar-mobile"
                      onClick={() => setOpen(false)}
                      className="flex h-[46px] w-full items-center justify-center rounded-[10px] border border-white/[0.12] text-[15px] font-semibold leading-5 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316]"
                      style={{ backgroundImage: CTA_BG }}
                    >
                      Book Your Demo
                    </LeadCTA>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
