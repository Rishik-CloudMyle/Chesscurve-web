import { Container } from "../ui";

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
        <div className="flex flex-col border-b border-line lg:flex-row lg:divide-x lg:divide-line">
          <div className="flex flex-col gap-5 pb-10 pt-16 lg:w-[420px] lg:shrink-0 lg:pr-8">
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
            <div className="flex flex-col gap-3 pt-10">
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

          <div className="flex-1 lg:pl-8">
            <div className="grid grid-cols-1 divide-y divide-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {COLUMNS.map((col) => (
                <div key={col.title} className="flex flex-col gap-6 px-0 pb-6 pt-10 sm:px-10 lg:pt-20">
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

            <div className="flex items-center gap-3 border-t border-line py-6 sm:pl-10">
              <p className="flex-1 font-serif text-base italic tracking-[-0.16px] text-navy">Follow us on</p>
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

        <div className="flex flex-col items-start justify-between gap-8 border-b border-line py-14 lg:flex-row lg:items-center">
          <p className="font-sans text-[56px] font-medium leading-[0.95] tracking-[-0.03em] text-navy sm:text-7xl">
            Let&rsquo;s
            <br />
            <span className="bg-gradient-to-r from-orange to-orange-bright bg-clip-text font-serif not-italic text-transparent">
              Connect
            </span>
          </p>
          <div className="flex flex-col gap-3 lg:pl-10">
            <p className="text-sm tracking-[-0.14px] text-ink-faint">INDIA</p>
            <p className="text-base tracking-[-0.16px] text-navy">
              21-B, Sri Ramnagar - Block C
              <br />
              Kondapur, Telangana 500084
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
