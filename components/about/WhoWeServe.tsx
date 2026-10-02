import Reveal from "@/lib/Reveal";
import { CHESSBOARD_FIGMA_LIGHT } from "@/lib/patterns";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import Grain from "../Grain";
import { Container } from "../ui";

/* Figma "About us" / "Coaches section" (node 5675:6881) — despite the layer
   name this is "Who We Serve": a two-column split with the copy on the left
   and four audience cards on the right, divided by a single #e6e6e6 hairline,
   with the chessboard showing behind the card column only.

   Each card is a 70% white wash over a solid colour, with a grained blob
   bleeding out of its top-right corner.

   Figma positions those blobs as ROTATED bounding boxes, so the offsets can't
   be read off directly. Each entry below is instead the blob's own unrotated
   size and the centre it turns about — `right`/`top` locate that centre and the
   translate(50%,-50%) puts the element on it. `right` is a percentage of the
   512px card so it tracks the column; `top` stays px, measured from the card's
   top edge. */

const AUDIENCES = [
  {
    label: "PARENTS",
    color: "#fb9d05",
    tint: "#ffe587",
    body: "For families looking for structured learning, transparency, and measurable progress.",
    blob: "/assets/about/serve-parents.svg",
    mask: "/assets/about/serve-parents-mask.svg",
    blobStyle: { right: "4.53%", top: "23.41px", width: "41.89%", aspectRatio: "214.487 / 220.344" },
    rotate: 80.84,
  },
  {
    label: "BEGINNERS",
    color: "#7a4fd8",
    tint: "#a998ed",
    body: "A clear and engaging path that guides every child from their very first move.",
    blob: "/assets/about/serve-beginners.svg",
    mask: "/assets/about/serve-beginners-mask.svg",
    blobStyle: { right: "11.89%", top: "44.11px", width: "48.5%", aspectRatio: "248.299 / 252.32" },
    rotate: -146.65,
  },
  {
    label: "INTERMEDIATE PLAYERS",
    color: "#118a5b",
    tint: "#adedcb",
    body: "Structured development and focused preparation for competitive chess.",
    blob: "/assets/about/serve-intermediate.svg",
    mask: "/assets/about/serve-intermediate-mask.svg",
    blobStyle: { right: "13.12%", top: "16.4px", width: "37.83%", aspectRatio: "193.692 / 187.597" },
    rotate: -117.89,
  },
  {
    label: "ADVANCED PLAYERS",
    color: "#ec1380",
    tint: "#ffcbec",
    body: "High-performance training for national, international, and FIDE-level competition.",
    blob: "/assets/about/serve-advanced.svg",
    mask: "/assets/about/serve-advanced-mask.svg",
    blobStyle: { right: "14%", top: "6.13px", width: "48.05%", aspectRatio: "246 / 238.259" },
    rotate: 33.49,
  },
];

/** Figma paints a flat 70% white over the tint rather than a lighter hex. */
const wash = (tint: string) =>
  `linear-gradient(90deg,rgba(255,255,255,0.7) 0%,rgba(255,255,255,0.7) 100%),linear-gradient(90deg,${tint},${tint})`;

export default function WhoWeServe() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        {/* border-b on the ROW so the bottom rule runs under BOTH columns as
           one continuous element-owned line (span-based rules get swallowed by
           fractional-pixel rounding against the next section). */}
        <div className="flex w-full flex-col items-start border-b border-[#e6e6e6] lg:flex-row">
          {/* copy column */}
          <Reveal className="w-full min-w-0 py-12 lg:max-w-[576px] lg:flex-1 lg:px-16 lg:py-20">
            <SectionHeading
              align="left"
              tone="pink"
              eyebrow="Who We Serve"
              title={
                <>
                  A Journey Designed for every{" "}
                  <SerifAccent block={false}>Stage of Chess.</SerifAccent>
                </>
              }
              description={
                <>
                  <span className="text-[#0b0b0b]">ChessCurve</span> guides your child from their
                  first move to competitive play, building confidence along the way.
                </>
              }
            />
          </Reveal>

          {/* card column — the chessboard sits behind these only */}
          {/* border-b lives on the column ELEMENT (not a positioned hairline
             span): overflow-hidden clips children to the padding box, so
             nothing inside can cover it, and the next section can't swallow it
             on fractional-pixel viewports — which made the span version flash
             and vanish. */}
          <div className="relative w-full min-w-0 overflow-hidden border-[#e6e6e6] py-12 lg:flex-1 lg:border-l lg:px-16 lg:py-20">
            {/* Figma pattern (node 5675:7101): #fafafa checker on an OPAQUE
               white base — without the white the tile sat on the page's
               #fcfcfc and washed out to near-invisible. */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundColor: "#ffffff",
                backgroundImage: CHESSBOARD_FIGMA_LIGHT,
                backgroundSize: "160px 160px",
                backgroundPosition: "left top",
              }}
            />
            {/* right rail — the opaque board plane paints over PageGrid's rail
               at the column edge, so re-draw it on top */}
            <span aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-px bg-[#e6e6e6]" />

            <Reveal delay={0.1} className="relative flex flex-col gap-6">
              {AUDIENCES.map((a, i) => (
                <div
                  key={a.label}
                  className={`relative flex items-start gap-6 overflow-hidden rounded-[24px] border-2 border-white p-6 lg:p-8 ${
                    i === 0
                      ? "shadow-[0px_34px_20px_rgba(0,0,0,0.01),0px_15px_15px_rgba(0,0,0,0.02),0px_4px_8px_rgba(0,0,0,0.02)]"
                      : ""
                  }`}
                  style={{ backgroundImage: wash(a.tint) }}
                >
                  <div
                    aria-hidden
                    className="pointer-events-none absolute hidden lg:block"
                    style={{ ...a.blobStyle, transform: `translate(50%,-50%) rotate(${a.rotate}deg)` }}
                  >
                    <img decoding="async" src={a.blob} alt="" className="block h-full w-full" />
                    <Grain mask={a.mask} />
                  </div>

                  <div className="relative z-10 flex min-w-0 flex-1 flex-col gap-3 self-stretch lg:max-w-[320px] lg:gap-4">
                    <p className="text-body-base font-semibold" style={{ color: a.color }}>
                      {a.label}
                    </p>
                    <p className="text-body-large font-medium text-[#0b0b0b]">{a.body}</p>
                  </div>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </Container>
      {/* rails + bottom rule redrawn above the section's opaque planes and artwork */}
      <PageGrid chessboard={false} bottomRule className="z-10" mobileGutter />
    </section>
  );
}
