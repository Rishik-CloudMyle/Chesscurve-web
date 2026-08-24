import { Container } from "../ui";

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
    <footer className="bg-white">
      <Container>
        <div className="flex flex-col border-b border-line lg:h-[516px] lg:flex-row lg:divide-x lg:divide-line">
          <div className="flex flex-col lg:w-[420px] lg:shrink-0">
            <div className="flex flex-col gap-5 px-6 pb-[80px] pt-16 lg:px-[24px]">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
                <img
                  src="/assets/footer/promise-badge.png"
                  alt=""
                  className="h-6 w-6 shrink-0 rounded-full object-cover"
                />
                <span className="text-[15px] text-navy">Our Promise</span>
              </span>
              <p className="max-w-[380px] font-serif text-2xl italic leading-[1.3] tracking-[-0.24px] text-navy">
                &ldquo;Building a future where every child learns with purpose, grows with
                confidence, and makes every parent proud.&rdquo;
              </p>
            </div>
            <div className="h-px w-full bg-line" />
            <div className="flex flex-col gap-3 px-6 py-10 lg:px-[24px]">
              <p className="text-sm tracking-[-0.14px] text-ink-faint">NEWSLETTER</p>
              <form className="flex gap-2">
                <div className="flex flex-1 items-center rounded-[10px] border border-line px-3 py-2">
                  <input
                    type="email"
                    placeholder="Your email address"
                    className="w-full bg-transparent text-sm tracking-[-0.14px] text-ink-faint outline-none placeholder:text-ink-faint"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex h-auto shrink-0 items-center justify-center rounded-[10px] bg-orange px-4 py-2.5 text-[15px] font-semibold text-white shadow-[0_1px_2px_0_rgba(14,18,27,0.24)] transition-transform hover:scale-[1.02] active:scale-[0.99]"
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
                  <p className="text-sm tracking-[-0.14px] text-ink-faint">{col.title.toUpperCase()}</p>
                  <ul className="flex flex-col gap-4 text-base tracking-[-0.16px] text-navy">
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

            <div className="h-px w-full bg-line" />
            <div className="flex items-center gap-24 py-5 pl-10 pr-5">
              <p className="flex-1 font-serif text-xl italic tracking-[-0.6px] text-navy">Follow us on</p>
              <div className="flex items-center overflow-hidden rounded-lg border border-line">
                {SOCIALS.map((s, i) => (
                  <a
                    key={s.name}
                    href="#"
                    aria-label={s.name}
                    className={`flex h-12 w-12 items-center justify-center border-line transition-colors hover:bg-paper-muted ${
                      i > 0 ? "border-l" : ""
                    } ${i % 2 === 1 ? "bg-paper-muted" : ""}`}
                  >
                    <img src={s.icon} alt="" className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-center gap-8 border-b border-line py-12 lg:h-[237px] lg:flex-row lg:items-center lg:divide-x lg:divide-line">
          <p className="font-sans text-[56px] font-medium leading-[0.95] tracking-[-0.03em] text-navy sm:text-7xl">
            Let&rsquo;s
            <br />
            <span className="bg-gradient-to-r from-orange to-orange-bright bg-clip-text font-serif not-italic text-transparent">
              Connect
            </span>
          </p>
          <div className="flex flex-1 flex-col items-end gap-3 py-14 pl-10 text-right">
            <p className="text-sm tracking-[-0.14px] text-ink-faint">INDIA</p>
            <p className="text-base tracking-[-0.16px] text-navy">
              21-B, Sri Ramnagar - Block C
              <br />
              Kondapur, Telangana 500084
            </p>
          </div>
        </div>

        <div className="relative hidden py-6 md:block">
          <div className="absolute inset-x-0 top-0 h-px bg-line" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-line" />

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
