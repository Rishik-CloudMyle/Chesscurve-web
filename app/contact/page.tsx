import type { Metadata } from "next";
import Navbar from "@/components/sections/Navbar";
import FAQ from "@/components/sections/FAQ";
import FinalCTA from "@/components/sections/FinalCTA";
import Footer from "@/components/sections/Footer";
import CopyRights from "@/components/sections/CopyRights";
import SectionSpacer from "@/components/SectionSpacer";
import PageGrid from "@/components/PageGrid";
import SectionEyebrow from "@/components/SectionEyebrow";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Us — ChessCurve",
  description:
    "Talk to the ChessCurve team: call, WhatsApp or email us, or send a message about classes, demos, fees or scholarships. We reply within 1 day.",
};

const SERIF = { fontFamily: "var(--font-dm-serif), Georgia, serif" } as const;
const COL = "relative mx-auto w-full max-w-[1328px] px-2 lg:w-[87.8%] lg:px-6";

const PHONE = "+91 81060 68181";
const PHONE_HREF = "tel:+918106068181";
const WHATSAPP_HREF = "https://wa.me/918106068181?text=Hi%20ChessCurve%2C%20I%27d%20like%20to%20know%20more%20about%20your%20chess%20classes.";
const EMAIL = "admin@chesscurve.com";

const CHANNELS = [
  { label: "Call us", value: PHONE, href: PHONE_HREF, tint: "#fff3e8", color: "#ff6800", icon: "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" },
  { label: "WhatsApp", value: "Chat with our team", href: WHATSAPP_HREF, tint: "#e9f9f0", color: "#22a06b", icon: "M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z" },
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, tint: "#f3e8ff", color: "#9c33ff", icon: "M4 6h16v12H4zM4 7l8 6 8-6" },
];

const OFFICES = [
  {
    name: "Hyderabad",
    tag: "Office",
    address: "21-B, Sri Ramnagar - Block C, Kondapur, Telangana 500084, India",
  },
  {
    name: "Palakollu",
    tag: "Registered office",
    address: "H. No. 2-22, Sivalayam Street, Varidhanam, Palakollu (Mdl), West Godavari, Andhra Pradesh 534260, India",
  },
];

const STEPS = [
  { n: "01", title: "We reply", text: "Someone from our team gets back to you within 1 day, on WhatsApp or email." },
  { n: "02", title: "Smart Start", text: "We understand your child's level with a short assessment and a demo class." },
  { n: "03", title: "Your plan", text: "You get the right program, semester and learning format for your child." },
];

const CONTACT_FAQS = [
  { q: "How quickly will you reply?", a: "Our team replies within 1 day, on WhatsApp or email — whichever you prefer." },
  { q: "How do I book a demo class?", a: "Tap “Book Your Demo” at the top of any page, send us a message here, or ask Cheeku (the robot in the corner) to book one for you." },
  { q: "Are classes online?", a: "Yes. Every class is live and online in our digital classroom, so students can join from anywhere — we teach families in 50+ countries." },
  { q: "Which languages do you teach in?", a: "English, Hindi, Telugu, Tamil, Kannada and Malayalam." },
  { q: "Can you tell me the fees?", a: "Our team shares fees personally, based on the program and learning format that suits your child. Send us a message and we'll explain the options." },
  { q: "Do you offer scholarships?", a: "Yes — we reserve seats every semester for exceptional students on our Scholarship Program. Choose “Scholarship” in the form above." },
  { q: "I'm a school or academy. Can we partner?", a: "We'd love to talk. Choose “Schools & partnerships” in the form and tell us about your institution." },
];

const directions = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

function Icon({ d, className = "size-5" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d={d} />
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* 1. intro + the three ways to reach us */}
        <section id="top" className="relative bg-[#fcfcfc]">
          <PageGrid chessboard={false} topRule bottomRule mobileGutter />
          <div className={`${COL} py-12 sm:py-16`}>
            <div className="mx-auto flex max-w-[720px] flex-col items-center gap-4 text-center">
              <SectionEyebrow tone="purple">Contact Us</SectionEyebrow>
              <h1 className="text-[36px] font-medium leading-[1.12] tracking-[-1.2px] text-[#0b0b0b] sm:text-[48px] lg:text-[56px] lg:tracking-[-1.7px]">
                Let&apos;s talk about your{" "}
                <span className="-mr-[0.12em] inline-block bg-[linear-gradient(140deg,#ff8633_0%,#ff6800_100%)] bg-clip-text pr-[0.12em] italic text-transparent" style={SERIF}>
                  child&apos;s chess journey.
                </span>
              </h1>
              <p className="max-w-[560px] text-[16px] leading-7 text-[#535353] sm:text-[18px]">
                Call, WhatsApp or write to us. Tell us where your child is today and what you&apos;d like them to achieve — we&apos;ll help you find the right start.
              </p>
            </div>
            <div className="mx-auto mt-10 grid max-w-[960px] gap-3 sm:grid-cols-3">
              {CHANNELS.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-3 rounded-[16px] border border-[#ececec] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-[12px] transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110" style={{ background: c.tint, color: c.color }}>
                    <Icon d={c.icon} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[12px] font-medium uppercase tracking-[0.6px] text-[#8a8a8a]">{c.label}</span>
                    <span className="block truncate text-[15px] font-medium text-[#0b0b0b] transition-colors group-hover:text-[#ff6800]">{c.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <SectionSpacer />

        {/* 2. the form + offices */}
        <section id="message" className="relative bg-[#fcfcfc]">
          <PageGrid chessboard={false} bottomRule mobileGutter />
          <div className={`${COL} pb-12 sm:pb-16`}>
            <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:gap-8">
              <div className="rounded-[20px] border border-[#ececec] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:p-8">
                <h2 className="text-[26px] font-medium leading-[1.2] tracking-[-0.6px] text-[#0b0b0b] sm:text-[32px]">Tell us about your child</h2>
                <p className="mb-6 mt-1 text-[15px] text-[#6b6b6b]">It takes about two minutes.</p>
                <ContactForm />
              </div>

              <div className="flex flex-col gap-4">
                {OFFICES.map((o) => (
                  <div key={o.name} className="rounded-[20px] border border-[#ececec] bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                    <span className="inline-block rounded-full bg-[#fff3e8] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.6px] text-[#ff6800]">{o.tag}</span>
                    <h3 className="mt-2 text-[20px] font-medium text-[#0b0b0b]">{o.name}</h3>
                    <p className="mt-1 text-[14px] leading-6 text-[#535353]">{o.address}</p>
                    <div className="mt-3 overflow-hidden rounded-[14px] border border-[#ececec] bg-[#f5f5f5]">
                      <iframe
                        title={`Map: ChessCurve ${o.tag.toLowerCase()}, ${o.name}`}
                        src={`https://www.google.com/maps?q=${encodeURIComponent(o.address)}&output=embed`}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        className="block h-[190px] w-full border-0 grayscale-[30%] transition-[filter] duration-500 hover:grayscale-0"
                      />
                    </div>
                    <a
                      href={directions(o.address)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-3 inline-flex items-center gap-1 text-[14px] font-semibold text-[#ff6800]"
                    >
                      Get directions <span className="transition-transform group-hover:translate-x-1" aria-hidden>→</span>
                    </a>
                  </div>
                ))}
                <div className="rounded-[20px] bg-[linear-gradient(160deg,#fff3e8_0%,#f3e8ff_100%)] p-5">
                  <h3 className="text-[18px] font-medium text-[#0b0b0b]">We reply within 1 day</h3>
                  <p className="mt-1 text-[14px] leading-6 text-[#535353]">
                    Classes are live and online, for families in 50+ countries. For a complaint, see our{" "}
                    <a href="/grievance-redressal" className="font-medium text-[#ff6800] hover:underline">Grievance Redressal</a> page.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SectionSpacer />

        {/* 3. what happens next */}
        <section id="next" className="relative bg-[#fcfcfc]">
          <PageGrid chessboard={false} bottomRule mobileGutter />
          <div className={`${COL} py-12 sm:py-16`}>
            <h2 className="text-center text-[30px] font-medium tracking-[-1px] text-[#0b0b0b] sm:text-[40px]">
              What happens{" "}
              <span className="bg-[linear-gradient(140deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent" style={SERIF}>next.</span>
            </h2>
            <ol className="mx-auto mt-10 grid max-w-[1000px] gap-4 sm:grid-cols-3">
              {STEPS.map((s) => (
                <li key={s.n} className="relative rounded-[20px] border border-[#ececec] bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                  <span className="text-[32px] font-medium leading-none text-[#ffd2b0]" style={SERIF}>{s.n}</span>
                  <h3 className="mt-3 text-[18px] font-semibold text-[#0b0b0b]">{s.title}</h3>
                  <p className="mt-1 text-[14px] leading-6 text-[#535353]">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <SectionSpacer />
        <FAQ titleTop="Questions," titleAccent="answered." faqs={CONTACT_FAQS} />
        <SectionSpacer />
        <FinalCTA />
        <SectionSpacer />
      </main>
      <Footer />
      <CopyRights />
    </>
  );
}
