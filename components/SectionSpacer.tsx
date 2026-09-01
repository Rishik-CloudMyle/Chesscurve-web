import PageGrid from "./PageGrid";

/**
 * Figma "Spacer" (node 803:2541) — a 92px band placed between sections. It has
 * no content: just the 1280-column vertical rails continuing through it and a
 * full-bleed 1px bottom hairline. No chessboard.
 */
export default function SectionSpacer() {
  return (
    <div className="relative h-[92px] bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule />
    </div>
  );
}
