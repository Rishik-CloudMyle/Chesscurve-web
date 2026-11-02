import type { ReactNode } from "react";
import PageGrid from "../PageGrid";
import { Container } from "../ui";

/* Body shared by the legal pages: numbered sections on the left and a peach
   "Quick Links" card on the right that follows the reader (sticky, clear of
   the 92px navbar). Below lg the card moves above the sections and stops
   being sticky. Links are bare `#id`s, so Lenis' anchor handler gives them a
   smooth scroll with the navbar offset; `scroll-mt` covers reduced motion,
   where Lenis is off and the browser jumps natively. */

export type LegalSection = { id: string; title: string; body: ReactNode };

const TEXT = "text-[16px] leading-6 tracking-[-0.01em] text-[#535353]";

/** A body paragraph. Paragraphs in a section are 24px apart. */
export function P({ children }: { children: ReactNode }) {
  return <p className={TEXT}>{children}</p>;
}

/** A lead-in sentence and the bullets it introduces, kept 8px apart. */
export function BulletList({ lead, items }: { lead: ReactNode; items: string[] }) {
  return (
    <div className="flex flex-col gap-2">
      <p className={TEXT}>{lead}</p>
      <ul className={`flex flex-col gap-2 ${TEXT}`}>
        {items.map((item) => (
          <li key={item} className="flex gap-3 pl-2">
            <span aria-hidden className="shrink-0">
              &bull;
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** An inline link in body copy (email, phone, website). */
export function A({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="text-[#0b0b0b] underline decoration-[#0b0b0b]/40 underline-offset-[3px] transition-colors hover:text-orange hover:decoration-orange"
    >
      {children}
    </a>
  );
}

/** Label / value rows in a neutral card — for a document's identifying details. */
export function DetailsCard({
  rows,
  footnote,
}: {
  rows: { label: string; value: ReactNode }[];
  footnote?: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-5 rounded-2xl border border-[#e6e6e6] bg-white p-5 lg:p-6">
      <dl className="flex flex-col gap-3">
        {rows.map((r) => (
          <div key={r.label} className="flex flex-col gap-0.5 sm:flex-row sm:gap-4">
            <dt className="shrink-0 text-[14px] font-semibold leading-6 tracking-[-0.01em] text-[#0b0b0b] sm:w-[160px] sm:text-[15px]">
              {r.label}
            </dt>
            <dd className="text-[16px] leading-6 tracking-[-0.01em] text-[#0b0b0b]">{r.value}</dd>
          </div>
        ))}
      </dl>
      {footnote && (
        <>
          <div className="h-px w-full bg-[#e6e6e6]" />
          <p className={TEXT}>{footnote}</p>
        </>
      )}
    </div>
  );
}

const num = (i: number) => String(i + 1).padStart(2, "0");

function QuickLinks({ sections }: { sections: LegalSection[] }) {
  return (
    <nav
      aria-label="Quick links"
      className="flex flex-col gap-4 rounded-2xl border border-[#ffe4d1] bg-[#fff3eb] p-5"
    >
      <p className="text-[18px] font-medium leading-6 tracking-[-0.01em] text-[#0b0b0b] lg:text-[20px] lg:leading-7">
        Quick Links
      </p>
      <ol className="flex flex-col gap-3 text-[15px] leading-6 tracking-[-0.01em] text-[#404040] lg:text-[16px]">
        {sections.map((s, i) => (
          <li key={s.id} className="flex gap-3">
            <span className="shrink-0 tabular-nums">{num(i)}.</span>
            <a
              href={`#${s.id}`}
              className="underline decoration-[#404040]/70 underline-offset-[3px] transition-colors hover:text-orange hover:decoration-orange"
            >
              {s.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

export default function LegalContent({
  sections,
  preface,
}: {
  sections: LegalSection[];
  /** optional block above section 01 (e.g. a DetailsCard) */
  preface?: ReactNode;
}) {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="flex flex-col gap-10 px-4 pb-10 pt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_294px] lg:items-start lg:gap-6 lg:pb-16 lg:pt-16">
          {/* lg:order-2 puts the card in the right column; below lg it leads */}
          <aside className="lg:sticky lg:top-[148px] lg:order-2">
            <QuickLinks sections={sections} />
          </aside>

          <div className="flex max-w-[930px] flex-col gap-14">
            {preface}
            {sections.map((s, i) => (
              <article key={s.id} id={s.id} className="flex scroll-mt-[148px] flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <span className="text-[14px] font-medium leading-5 text-orange">{num(i)}</span>
                  <h2 className="text-[28px] font-medium leading-[34px] tracking-[-0.02em] text-[#0b0b0b] lg:text-[32px] lg:leading-[38px]">
                    {s.title}
                  </h2>
                </div>
                <div className="flex flex-col gap-6">{s.body}</div>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
