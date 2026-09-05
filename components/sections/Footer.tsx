import { Container } from "../ui";
import PageGrid from "../PageGrid";

const SERIF = { fontFamily: "var(--font-dm-serif), Georgia, serif" } as const;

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

export default function Footer() {
  return (
    <footer className="relative bg-white">
      <PageGrid chessboard={false} bottomRule />
      <Container>
        <div className="flex flex-col border-b border-line lg:h-[516px] lg:flex-row lg:divide-x lg:divide-line">
          <div className="flex flex-col lg:w-[420px] lg:shrink-0">
            <div className="flex flex-col gap-5 px-6 pb-[80px] pt-16 lg:px-[24px]">
              <span className="inline-flex w-fit items-center gap-2 rounded-[120px] border border-[#e5e5e5] bg-white py-1.5 pl-1.5 pr-4 drop-shadow-[0px_48px_6.5px_rgba(0,0,0,0),0px_31px_6px_rgba(0,0,0,0.01),0px_17px_5px_rgba(0,0,0,0.03),0px_8px_4px_rgba(0,0,0,0.04),0px_2px_2px_rgba(0,0,0,0.05)]">
                <img
                  src="/assets/footer/promise-badge.png"
                  alt=""
                  className="size-6 shrink-0 object-contain"
                />
                <span className="text-[15px] leading-5 text-[#00063d]">Our Promise</span>
              </span>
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
              <form className="flex gap-2">
                <div className="flex flex-1 items-center rounded-[10px] border border-[#e5e5e5] px-3 py-2">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full bg-transparent text-[14px] leading-5 tracking-[-0.14px] text-[#00063d] outline-none placeholder:text-[#80839e]"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center rounded-[10px] border border-white/[0.12] px-4 py-2.5 text-[15px] font-semibold leading-5 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99]"
                  style={{ backgroundImage: "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)" }}
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="flex flex-1 flex-col lg:h-full">
            <div className="grid flex-1 grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {COLUMNS.map((col) => (
                <div key={col.title} className="flex flex-col gap-6 px-6 pb-10 pt-20 lg:px-10">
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

            <div className="h-px w-full bg-[#e5e5e5]" />
            <div className="flex items-center gap-3 py-6 pl-10 pr-5">
              <p className="flex-1 text-[16px] italic leading-[1.3] tracking-[-0.16px] text-[#00063d]" style={SERIF}>
                Follow us on
              </p>
              <div className="flex items-center overflow-hidden rounded-[8px] border border-[#e5e5e5]">
                {SOCIALS.map((s, i) => (
                  <a
                    key={s.name}
                    href="#"
                    aria-label={s.name}
                    className={`flex size-12 items-center justify-center border-[#e5e5e5] transition-colors hover:bg-[#fafafa] ${
                      i > 0 ? "border-l" : ""
                    } ${i % 2 === 1 ? "bg-[#f5f5f5]" : ""}`}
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
        <div className="flex flex-col items-start justify-center gap-8 border-b border-[#e5e5e5] py-14 lg:flex-row lg:items-stretch lg:gap-0 lg:divide-x lg:divide-[#e5e5e5]">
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
          <div className="flex flex-1 flex-col items-end justify-center gap-3 pl-10">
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
          <div className="absolute inset-x-0 top-0 h-px bg-[#e5e5e5]" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-[#e5e5e5]" />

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
          <div className="absolute left-2 top-[38px] grid h-[640px] grid-rows-8 text-[15px] font-medium text-[#d3d3d3]">
            {RANKS.map((r) => (
              <span key={r} className="flex items-center">
                {r}
              </span>
            ))}
          </div>
          <div className="absolute right-2 top-[38px] grid h-[640px] grid-rows-8 text-[15px] font-medium text-[#d3d3d3]">
            {[...RANKS].reverse().map((r) => (
              <span key={r} className="flex items-center">
                {r}
              </span>
            ))}
          </div>

          <div
            className="absolute left-1/2 top-1/2 w-full max-w-[556px] -translate-x-1/2 -translate-y-1/2"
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
          </div>
        </div>
      </Container>
    </footer>
  );
}
