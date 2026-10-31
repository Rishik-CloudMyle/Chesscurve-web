import LeadCTA from "../LeadCTA";

/* Admission-offer strip above the navbar on every page (client design,
   "Desktop / Homepage"): deep purple, small white caps with the offer in
   orange, a rocket and an hourglass. It slides continuously on every screen
   size, like a ticker (pauses on hover; with reduced motion it stays still and
   can be swiped instead). "AVAIL NOW!" opens the sign-up form.

   It sits above the sticky header and scrolls away with the page, so the
   header's height — and every in-page scroll offset tuned to it — is
   unchanged. */

const ORANGE = "text-[#ff8633]";

function Rocket() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4 shrink-0" fill="none">
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" fill="#ffb27a" />
      <path
        d="M12 15l-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"
        fill="#ff8633"
      />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" fill="#ff6800" />
      <circle cx="16" cy="8" r="1.6" fill="#3e006f" />
    </svg>
  );
}

function Hourglass() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4 shrink-0" fill="none">
      <path d="M6 2h12M6 22h12" stroke="#34d399" strokeWidth="2" strokeLinecap="round" />
      <path d="M7 2v3.5a5 5 0 0 0 2.2 4.15L12 12l2.8-2.35A5 5 0 0 0 17 5.5V2" fill="#34d399" fillOpacity="0.35" stroke="#34d399" strokeWidth="1.6" />
      <path d="M7 22v-3.5a5 5 0 0 1 2.2-4.15L12 12l2.8 2.35A5 5 0 0 1 17 18.5V22" stroke="#34d399" strokeWidth="1.6" />
      <path d="M9 21c.6-1.8 1.6-2.7 3-2.7s2.4.9 3 2.7z" fill="#34d399" />
    </svg>
  );
}

function Message({ copy = false }: { copy?: boolean }) {
  return (
    <span className="flex shrink-0 items-center gap-5 px-5" aria-hidden={copy || undefined}>
      <span className="flex items-center gap-2 whitespace-nowrap">
        <Rocket />
        <span>
          Mega admission offer! <span className={ORANGE}>Flat 60% off</span> +{" "}
          <span className={ORANGE}>Additional 10% discount!</span>
        </span>
      </span>
      <span aria-hidden className="size-1 shrink-0 rounded-full bg-white/35" />
      <span className="flex items-center gap-2 whitespace-nowrap">
        <Hourglass />
        <span>
          Limited student registrations only –{" "}
          <LeadCTA plan="announcement-bar" className={`${ORANGE} font-semibold uppercase hover:underline`}>
            Avail now! →
          </LeadCTA>
        </span>
      </span>
    </span>
  );
}

export default function AnnouncementBar() {
  return (
    <div
      role="region"
      aria-label="Admission offer"
      className="no-scrollbar relative z-40 flex h-9 items-center overflow-hidden bg-[#3e006f] motion-reduce:overflow-x-auto text-[11.5px] font-medium uppercase tracking-[0.04em] text-white sm:text-[12.5px]"
    >
      {/* A seamless loop: two identical halves, slid left by exactly one half.
         Each half holds the message three times so it is wider than even a
         large desktop screen and no gap ever opens at the right edge. */}
      <div className="flex w-max animate-marquee" style={{ animationDuration: "45s" }}>
        {[0, 1].map((half) => (
          <div key={half} className="flex" aria-hidden={half === 1 || undefined}>
            <Message copy={half === 1} />
            <Message copy />
            <Message copy />
          </div>
        ))}
      </div>
    </div>
  );
}
