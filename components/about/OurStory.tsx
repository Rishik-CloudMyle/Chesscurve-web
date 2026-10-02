import Reveal from "@/lib/Reveal";
import { CHESSBOARD_DARK } from "@/lib/patterns";
import PageGrid from "../PageGrid";
import SectionHeading from "../SectionHeading";
import SerifAccent from "../SerifAccent";
import Grain from "../Grain";
import { Container } from "../ui";

/* Figma "About us" / "Solution Section" (node 5671:117012) — despite the layer
   name this is "Our Story": a #0b0b0b panel inset in the row, chessboard
   showing through the top third only, then the story copy beside a two-photo
   collage with a grained pink blob behind it.

   Previously this section painted #0b0b0b full-bleed onto the <section>, used
   its own max-w-[1200px] column and mounted no PageGrid, so the site's vertical
   rails broke here. It is now the same inset panel as its neighbours. */

/* Figma holds the panel colour solid to 65% of its height and fades out above,
   so the board only reads at the top. The panel is 865px tall, which is what
   that stop was measured against. */
const PANEL_FADE = "linear-gradient(to top,#0b0b0b 65.029%,rgba(10,10,10,0) 100%)";

const PARAGRAPHS = [
  "What started with a vision to make chess education more structured has grown into a complete learning community where children can learn, practice, compete, and discover their potential at every stage of their journey.",
  "We wanted to create more than just chess classes. We wanted to create a place where students can learn from expert coaches, understand their progress, build confidence, and stay inspired to keep improving.",
  "Today, ChessCurve brings education, coaching, technology, assessment, community, and competition together in one connected learning ecosystem, giving every student a clear path to grow from their first move toward their chess ambitions.",
];

export default function OurStory() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="relative flex w-full flex-col items-center gap-10 overflow-hidden bg-[#0b0b0b] py-12 lg:gap-14 lg:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: `${PANEL_FADE}, ${CHESSBOARD_DARK}`,
                backgroundSize: "auto, 160px 160px",
                backgroundPosition: "left top",
              }}
            />

            <Reveal className="relative w-full">
              <SectionHeading
                tone="pink"
                eyebrow="Our Story"
                onDark
                title={
                  <>
                    A Journey Built Around
                    <SerifAccent>Every Child.</SerifAccent>
                  </>
                }
                description={
                  // one uniform light gray — the white second half read as two
                  // different colours against the gray lead-in (user call)
                  "ChessCurve began with a simple belief: every child deserves a clear, meaningful, and inspiring journey in chess."
                }
              />
            </Reveal>

            {/* Mobile puts the collage FIRST and the copy under it (Figma
               5675:13632 — `Cards` is a vertical stack of image then text);
               desktop is copy-left / collage-right.

               This was previously a `flex-wrap` whose order fell out of
               flex-basis arithmetic — it happened to put the copy first, which
               is both wrong for mobile and fragile. It is now an explicit
               column with `lg:order-*`. */}
            <div className="relative mx-auto flex w-full max-w-[1120px] flex-col items-center gap-6 px-4 lg:flex-row lg:gap-0 lg:px-0">
              <Reveal className="order-2 flex w-full min-w-0 flex-col gap-6 text-left lg:order-1 lg:flex-1 lg:p-10">
                {/* white/70, matching the heading's on-dark description —
                   solid white read too bright on the #0b0b0b panel */}
                {PARAGRAPHS.map((p) => (
                  <p key={p} className="max-w-[492px] text-body-base text-white/70">
                    {p}
                  </p>
                ))}
              </Reveal>

              <Reveal delay={0.1} className="order-1 w-full max-w-[560px] shrink-0 lg:order-2">
                <div className="relative w-full" style={{ aspectRatio: "560 / 389" }}>
                  <div
                    className="pointer-events-none absolute"
                    style={{ right: "8.2%", top: "12.3%", width: "26.4%", aspectRatio: "148.753 / 163.327" }}
                  >
                    <img decoding="async"
                      src="/assets/about/story-blob.svg"
                      alt=""
                      aria-hidden
                      className="size-full rotate-[-110.65deg]"
                    />
                    <Grain mask="/assets/about/story-blob-mask.svg" className="rotate-[-110.65deg]" />
                  </div>

                  <div
                    className="absolute overflow-hidden rounded-[20px] bg-white"
                    style={{ left: 0, top: 0, width: "68.75%", height: "63.75%" }}
                  >
                    <img decoding="async"
                      src="/assets/about/story-photo-1.webp"
                      alt="Two kids playing chess together"
                      className="size-full object-cover"
                    />
                  </div>
                  <div
                    className="absolute overflow-hidden rounded-[20px] border-[8px] border-[#0b0b0b] bg-white"
                    style={{ right: 0, bottom: 0, width: "57.7%", height: "53.5%" }}
                  >
                    <img decoding="async"
                      src="/assets/about/story-photo-2.webp"
                      alt="A parent and a young student playing chess"
                      className="size-full object-cover"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
