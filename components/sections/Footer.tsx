import { Container } from "../ui";
import PageGrid from "../PageGrid";
import SectionEyebrow from "../SectionEyebrow";
import NewsletterForm from "../NewsletterForm";

const SERIF = { fontFamily: "var(--font-dm-serif), Georgia, serif" } as const;

/* 80px squares, matching ChessBoardBand — the mobile band's squares are an
   absolute 80px in Figma, not a fraction of the column. */
const MOBILE_CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23f5f5f5'/%3E%3Crect y='80' width='80' height='80' fill='%23f5f5f5'/%3E%3C/svg%3E\")";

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
    links: ["Help center", "Pricing", "Scholarship", "Refund policy", "Terms", "Privacy"],
  },
];

const SOCIALS = [
  { name: "Facebook", icon: "/assets/footer/facebook.svg" },
  { name: "LinkedIn", icon: "/assets/footer/linkedin.svg" },
  { name: "Instagram", icon: "/assets/footer/instagram.svg" },
  { name: "YouTube", icon: "/assets/footer/youtube.svg" },
  { name: "X", icon: "/assets/footer/x-twitter.svg" },
];

/* Figma "Logo" instance — 1111.25 × 254 in the desktop board (node
   I5671:102646;5648:48205) and 315 × 72 in the mobile band
   (I5671:105577;5648:48394). Same 4.375 aspect either way, so one component
   with the layer offsets expressed as percentages covers both; the caller sets
   the box. Percentages come from the 175 × 40 source component. */
function FooterWordmark({ className = "" }: { className?: string }) {
  return (
    <div className={`relative ${className}`} style={{ aspectRatio: "1111.25 / 254" }} aria-label="ChessCurve" role="img">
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
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="relative bg-white">
      <PageGrid chessboard={false} bottomRule />
      <Container>
        <div className="flex flex-col border-b border-line lg:h-[516px] lg:flex-row lg:divide-x lg:divide-line">
          <div className="flex flex-col lg:w-[420px] lg:shrink-0">
            <div className="flex flex-col gap-5 px-6 pb-[80px] pt-16 lg:px-[24px]">
              {/* Figma (5648:48058) is a plain orange pill — no icon, white label. */}
              <SectionEyebrow tone="orange" className="w-fit">
                Our Promise
              </SectionEyebrow>
              <p
                className="text-[24px] italic leading-[1.3] tracking-[-0.24px] text-[#00063d]"
                style={SERIF}
              >
                &ldquo;Building a future where every child learns with purpose, grows with
                confidence, and makes every parent proud.&rdquo;
              </p>
            </div>
            <div className="h-px w-full bg-line" />
            <div className="flex flex-col gap-3 px-6 py-10 lg:px-[24px]">
              <p className="text-[14px] leading-5 tracking-[-0.14px] text-[#80839e]">NEWSLETTER</p>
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
                  <p className="text-[14px] leading-5 tracking-[-0.14px] text-[#80839e]">
                    {col.title.toUpperCase()}
                  </p>
                  <ul className="flex flex-col gap-4 text-[16px] leading-6 tracking-[-0.16px] text-[#00063d]">
                    {col.links.map((l) => (
                      <li key={l}>
                        <a href="#" className="transition-colors hover:text-orange">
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
            <div className="flex flex-col items-start gap-4 px-4 py-6 sm:flex-row sm:items-center sm:gap-3 sm:pl-10 sm:pr-5">
              <p className="text-[16px] italic leading-[1.3] tracking-[-0.16px] text-[#00063d] sm:flex-1" style={SERIF}>
                Follow us on
              </p>
              <div className="flex items-center overflow-hidden rounded-[8px] border border-[#e6e6e6]">
                {SOCIALS.map((s, i) => (
                  <a
                    key={s.name}
                    href="#"
                    aria-label={s.name}
                    // Figma has five plain white tiles split by 1px dividers —
                    // the alternating grey was a mini-chessboard that isn't in
                    // the design.
                    className={`flex size-12 items-center justify-center bg-white transition-colors hover:bg-[#fafafa] ${
                      i > 0 ? "border-l border-[#e6e6e6]" : ""
                    }`}
                  >
                    <img src={s.icon} alt="" className="size-5" />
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
        <div className="flex flex-col items-start justify-center gap-8 border-b border-[#e6e6e6] px-6 py-14 lg:flex-row lg:items-stretch lg:gap-0 lg:divide-x lg:divide-[#e6e6e6]">
          <p className="w-[444px] max-w-full text-[40px] font-medium leading-none tracking-[-1.5px] text-[#00063d] sm:text-[56px] sm:tracking-[-2.16px] lg:text-[64px] lg:leading-[70px] lg:tracking-[-1.92px]">
            Let&rsquo;s
            <br />
            <span
              className="bg-[linear-gradient(96deg,#ff8633_5%,#ff6800_96%)] bg-clip-text text-transparent"
              style={SERIF}
            >
              Connect
            </span>
          </p>
          <div className="flex flex-1 flex-col items-end justify-center gap-3 pl-10 pr-6">
            <div className="flex w-[240px] flex-col gap-3">
              <p className="text-[14px] leading-5 tracking-[-0.14px] text-[#80839e]">INDIA</p>
              <p className="text-[16px] leading-6 tracking-[-0.16px] text-[#00063d]">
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

          <div className="flex flex-col">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <div
                key={i}
                className="h-20 w-full"
                style={i % 2 === 0 ? { transform: "scaleY(-1) rotate(180deg)" } : undefined}
              >
                <img src="/assets/footerbar/plates.svg" alt="" className="h-full w-full" draggable={false} />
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
          <div className="absolute -left-[18px] top-[24px] grid h-[640px] grid-rows-8 text-[15px] font-medium text-[#d3d3d3]">
            {RANKS.map((r) => (
              <span key={r} className="flex items-center">
                {r}
              </span>
            ))}
          </div>
          <div className="absolute -right-[18px] top-[24px] grid h-[640px] grid-rows-8 text-[15px] font-medium text-[#d3d3d3]">
            {[...RANKS].reverse().map((r) => (
              <span key={r} className="flex items-center">
                {r}
              </span>
            ))}
          </div>

          <FooterWordmark className="absolute left-1/2 top-1/2 w-full max-w-[1111.25px] -translate-x-1/2 -translate-y-1/2" />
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
              backgroundSize: "160px 160px",
              backgroundPosition: "left top",
            }}
          />
          <FooterWordmark className="absolute left-1/2 top-1/2 w-full max-w-[315px] -translate-x-1/2 -translate-y-1/2" />
        </div>
      </Container>
    </footer>
  );
}
