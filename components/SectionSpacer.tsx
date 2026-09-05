import PageGrid from "./PageGrid";

/**
 * Figma "Spacer" (node 803:2541) — the band placed between sections. It has
 * no content: just the 1280-column vertical rails continuing through it and a
 * full-bleed 1px bottom hairline. No chessboard.
 *
 * Figma is 64px on mobile and 96 on desktop; the desktop value here stays at
 * the 92 it has always rendered, so only the mobile rhythm changes.
 */
export default function SectionSpacer() {
  return (
    <div className="relative h-16 bg-[#fcfcfc] lg:h-[92px]">
      <PageGrid chessboard={false} bottomRule />
    </div>
  );
}
