import { Container } from "../ui";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import NewsletterForm from "../NewsletterForm";
import Wordmark from "../Wordmark";

const SERIF = { fontFamily: "var(--font-dm-serif), Georgia, serif" } as const;

import { CHESSBOARD_FIGMA_LIGHT as MOBILE_CHESS } from "@/lib/patterns";

const FILES = ["A", "B", "C", "D", "E", "F", "G", "H"];
const RANKS = ["1", "2", "3", "4", "5", "6", "7", "8"];

const COLUMNS = [
  {
    title: "Programs",
    links: ["Graduation Program", "Post-Graduation", "Individual Classes", "Buddy Classes", "Group Classes", "Schools Program"],
  },
  {
    title: "Company",
    links: ["About Us", "Meet our coaches", "Digital classroom", "Success stories", "CSR & Impact", "Careers", "Contact"],
  },
  {
    title: "Support",
    links: ["Help center", "Pricing", "Scholarship", "Refund policy", "Terms & Conditions", "Privacy", "Grievance redressal"],
  },
];

// Footer links that have a page; the rest stay "#" until theirs exist.
const LINK_HREFS: Record<string, string> = {
  Contact: "/contact",
  "Help center": "/contact",
  "Refund policy": "/refund-policy",
  "Terms & Conditions": "/terms",
  Privacy: "/privacy",
  "Grievance redressal": "/grievance-redressal",
};

const SOCIALS = [
  { name: "Facebook", icon: "/assets/footer/facebook.svg", href: "https://www.facebook.com/profile.php?id=61593788561299" },
  { name: "Instagram", icon: "/assets/footer/instagram.svg", href: "https://www.instagram.com/chesscurve/" },
  { name: "YouTube", icon: "/assets/footer/youtube.svg", href: "https://www.youtube.com/@chesscurve" },
  { name: "X", icon: "/assets/footer/x-twitter.svg", href: "https://x.com/Chesscurve" },
];

export default function Footer() {
  return (
    <footer className="relative bg-white">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container mobileGutter>
        {/* No fixed height: the right column measures exactly 516px at the
           1512 design width, so any text wrap at a narrower viewport made it
           overflow the fixed box and pushed the social row past the wrapper's
           bottom border — which then looked missing. Flex-row stretch keeps
           the columns equal-height and the dividers full-height without it. */}
        <div className="flex flex-col border-b border-line lg:flex-row lg:divide-x lg:divide-line">
          {/* Figma "flex" column is 468px wide (node 5671:102646) */}
          <div className="flex flex-col lg:w-[38%] lg:shrink-0 xl:w-[468px]">
            {/* flex-1 per Figma's "content" (flex-[1_0_0]): the quote block
               absorbs the column's spare height so the newsletter row below is
               pushed to the column's BOTTOM — its underside lands on the same
               line as the social row across the divider. Without it the
               newsletter floated high with dead space beneath. */}
            <div className="flex flex-col gap-5 px-6 pb-[80px] pt-16 lg:flex-1 lg:px-[24px]">
              {/* Figma (5648:48058) is a plain orange pill — no icon, white label. */}
              <SectionEyebrow tone="orange" className="w-fit">
                Our Promise
              </SectionEyebrow>
              <p
                className="text-[24px] italic leading-[28px] tracking-[-0.24px] text-[#0b0b0b]"
                style={SERIF}
              >
                &ldquo;Building a future where every child learns with purpose, grows with
                confidence, and makes every parent proud.&rdquo;
              </p>
            </div>
            <div className="h-px w-full bg-line" />
            {/* Figma "newsletters" (5648:48062): border-t #e6e6e6 (the h-px rule
               above), px-24 py-40, gap-12, 14px #535353 label */}
            <div className="flex flex-col gap-3 px-6 py-10 lg:px-[24px]">
              <p className="text-[14px] leading-5 text-[#535353]">NEWSLETTER</p>
              <NewsletterForm />
            </div>
          </div>

          <div className="flex flex-1 flex-col lg:h-full">
            {/* Two columns on mobile (Programs | Company, then Support), three
               from sm. `divide-*` can't express that — in a 2-col grid it would
               put a left border on the third cell — so each cell carries its
               own borders. */}
            <div className="grid flex-1 grid-cols-2 sm:grid-cols-3">
              {COLUMNS.map((col, i) => (
                <div
                  key={col.title}
                  className={`flex flex-col gap-4 border-[#e6e6e6] px-4 pb-8 pt-10 sm:gap-6 sm:border-b-0 sm:px-6 sm:pb-10 sm:pt-20 lg:px-10 ${
                    i === COLUMNS.length - 1 ? "border-r sm:border-r-0" : i % 2 === 0 ? "border-r" : "sm:border-r"
                  } ${i < COLUMNS.length - 1 ? "border-b" : ""}`}
                >
                  <p className="text-[14px] leading-5 tracking-[-0.14px] text-[#404040]">
                    {col.title.toUpperCase()}
                  </p>
                  <ul className="flex flex-col gap-4 text-[16px] leading-6 tracking-[-0.16px] text-[#0b0b0b]">
                    {col.links.map((l) => (
                      <li key={l}>
                        <a href={LINK_HREFS[l] ?? "#"} className="transition-colors hover:text-orange">
                          {l}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="h-px w-full bg-[#e6e6e6]" />
            {/* Stacked on mobile — the label plus five 48px tiles can't share
               a row at phone width; side by side from sm, as Figma has it. */}
            {/* Figma "Social media" (5648:48109): pl-40 pr-20 py-20; the label
               is 20px DM Serif italic, 22px leading, -0.6px tracking, #0b0b0b;
               the "Slider" strip alternates white / #f5f5f5 tiles — a mini
               chessboard — split by 1px #e6e6e6 dividers. */}
            <div className="flex flex-col items-start gap-4 px-4 py-6 sm:flex-row sm:items-center sm:gap-3 sm:py-5 sm:pl-10 sm:pr-5">
              <p className="text-[20px] italic leading-[22px] tracking-[-0.6px] text-[#0b0b0b] sm:flex-1" style={SERIF}>
                Follow us on
              </p>
              <div className="flex items-center overflow-hidden rounded-[8px] border border-[#e6e6e6]">
                {SOCIALS.map((s, i) => (
                  <a
                    key={s.name}
                    href={s.href}
                    {...(s.href !== "#" ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    aria-label={s.name}
                    className={`flex size-12 items-center justify-center transition-colors ${
                      i % 2 === 1 ? "bg-[#f5f5f5] hover:bg-[#efefef]" : "bg-white hover:bg-[#fafafa]"
                    } ${i > 0 ? "border-l border-[#e6e6e6]" : ""}`}
                  >
                    <img decoding="async" src={s.icon} alt="" className="size-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Figma "div" (node 5538:10570): 444px title column + a single 1px
           separator (no gap either side of it) + a flex-1 address column
           padded 40px past the line — a stray `gap-8` here used to push the
           divider ~40px right of where Figma puts it. */}
        {/* Figma puts the vertical padding on the COLUMNS (title py-48,
           address py-56), not the row — so the address column's border-l runs
           the full row height and meets the rules above and below it. Wrapper
           padding kept only below lg, where the row stacks and has no divider. */}
        <div className="flex flex-col items-start justify-center gap-8 border-b border-[#e6e6e6] px-6 py-14 lg:flex-row lg:items-stretch lg:gap-0 lg:py-0">
          <p className="w-[444px] max-w-full text-[40px] font-medium leading-none tracking-[-1.5px] text-[#0b0b0b] sm:text-[56px] sm:tracking-[-2.16px] lg:self-center lg:py-12 lg:text-[64px] lg:leading-[70px] lg:tracking-[-1.92px]">
            Let&rsquo;s
            <br />
            <span
              className="bg-[linear-gradient(96deg,#ff8633_5%,#ff6800_96%)] bg-clip-text pb-[0.14em] -mb-[0.14em] pr-[0.06em] italic text-transparent"
              style={SERIF}
            >
              Connect
            </span>
          </p>
          <div className="flex flex-1 flex-col items-end justify-center gap-3 pl-10 pr-6 lg:border-l lg:border-[#e6e6e6] lg:py-14">
            <div className="flex w-[240px] flex-col gap-3">
              <p className="text-[14px] leading-5 tracking-[-0.14px] text-[#404040]">INDIA</p>
              <p className="text-[16px] leading-6 tracking-[-0.16px] text-[#0b0b0b]">
                21-B, Sri Ramnagar - Block C
                <br />
                Kondapur, Telangana 500084
              </p>
            </div>
          </div>
        </div>

        <div className="relative hidden py-6 md:block">
          <div className="absolute inset-x-0 top-0 h-px bg-[#e6e6e6]" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-[#e6e6e6]" />
          {/* the opaque plates rows cover PageGrid's column rails (the band's
             edges ARE the column edges) — re-own them above the plates, as
             Figma draws the rails across the board band */}
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-px bg-[#e6e6e6]" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-px bg-[#e6e6e6]" />

          <div className="flex flex-col">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div
                key={i}
                className="h-20 w-full"
                style={i % 2 === 0 ? { transform: "scaleY(-1) rotate(180deg)" } : undefined}
              >
                <img decoding="async" src="/assets/footerbar/plates.svg" alt="" className="h-full w-full" draggable={false} />
              </div>
            ))}
          </div>

          <div className="absolute inset-x-0 top-[2px] grid grid-cols-[repeat(16,minmax(0,1fr))] text-[15px] font-medium text-[#d3d3d3]">
            {[...FILES, ...FILES].map((f, i) => (
              <span key={i} className="text-center">
                {f}
              </span>
            ))}
          </div>
          <div className="absolute inset-x-0 bottom-[3px] grid grid-cols-[repeat(16,minmax(0,1fr))] text-[15px] font-medium text-[#d3d3d3]">
            {[...[...FILES].reverse(), ...[...FILES].reverse()].map((f, i) => (
              <span key={i} className="text-center">
                {f}
              </span>
            ))}
          </div>
          {/* Ranks sit OUTSIDE the board, in the container's own 24px gutter
             (Figma x=-18 / x=1282 against the 1280 board). They used to be at
             left-2/right-2 — 8px *inside* the board, overlapping the A and H
             files — and 14px low, because top-[38px] centred rank 1 at y=78
             while the first square's centre is 24 + 40 = 64. */}
          <div className="absolute -left-[18px] top-[24px] hidden h-[640px] grid-rows-8 lg:grid text-[15px] font-medium text-[#d3d3d3]">
            {RANKS.map((r) => (
              <span key={r} className="flex items-center">
                {r}
              </span>
            ))}
          </div>
          <div className="absolute -right-[18px] top-[24px] hidden h-[640px] grid-rows-8 lg:grid text-[15px] font-medium text-[#d3d3d3]">
            {[...RANKS].reverse().map((r) => (
              <span key={r} className="flex items-center">
                {r}
              </span>
            ))}
          </div>

          {/* Figma "BG Pattern" Logo (5648:48205): the wordmark box spans
             top 31.59% → bottom 31.44% of the 687px band, centred. */}
          <div className="absolute inset-x-0 bottom-[31.44%] top-[31.59%] flex items-center justify-center">
            <Wordmark mark="classic" className="w-full max-w-[1111.25px]" />
          </div>
        </div>

        {/* Mobile board band (Figma I5671:105577;5648:48337): 232px tall over
           the 374px content column, no A–H / 1–8 coordinates, and the logo
           centred at 315 × 72. The desktop band above is `md:block`, so before
           this the phone footer had no logo at all. */}
        <div className="relative h-[232px] w-full overflow-hidden md:hidden">
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              backgroundColor: "#ffffff",
              backgroundImage: MOBILE_CHESS,
              backgroundSize: "80px 80px",
              backgroundPosition: "left top",
            }}
          />
          <Wordmark mark="classic" className="absolute left-1/2 top-1/2 w-full max-w-[315px] -translate-x-1/2 -translate-y-1/2" />
          {/* the opaque checker plane covers the column rails — re-own them
             (Figma's mobile band keeps the rails visible over the board) */}
          <span aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-px bg-[#e6e6e6]" />
          <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-px bg-[#e6e6e6]" />
        </div>
      </Container>
    </footer>
  );
}
