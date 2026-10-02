import PageGrid from "../PageGrid";
import { Container } from "../ui";

/* Shared bits for the /technology page (Figma "Technology Page"). */

export const SHEEN_ORANGE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#ff6800,#ff6800)";
export const SHEEN_WHITE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#fff,#fff)";
export const SHEEN_PURPLE =
  "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#9c33ff,#9c33ff)";

export const BTN_ORANGE =
  "rounded-[10px] border border-white/[0.12] px-5 py-3 text-center text-[16px] font-semibold leading-6 text-white shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24),0px_0px_0px_1px_#f97316] transition-transform hover:scale-[1.02] active:scale-[0.99] lg:text-[18px] lg:leading-[26px]";
export const BTN_WHITE =
  "rounded-[10px] border border-[#cccdd8] px-5 py-3 text-center text-[16px] font-semibold leading-6 text-[#0b0b0b] shadow-[0px_1px_2px_0px_rgba(14,18,27,0.24)] transition-transform hover:scale-[1.02] active:scale-[0.99] lg:text-[18px] lg:leading-[26px]";

/** 80px dark chessboard (white at 7%) fading into the #0b0b0b panel. */
export const DARK_BOARD =
  "linear-gradient(to bottom, rgba(11,11,11,0) 0%, rgba(11,11,11,0.55) 55%, #0b0b0b 100%), url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Crect x='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.07'/%3E%3Crect y='80' width='80' height='80' fill='%23ffffff' fill-opacity='0.07'/%3E%3C/svg%3E\")";

/** Heading band: plain ground, rails, closed by a full-width rule like every other section. */
export function HeadingBand({
  children,
  id,
  rule = true,
}: {
  children: React.ReactNode;
  id?: string;
  /** false when the next band opens with its own strip (Tournament: the letter row) */
  rule?: boolean;
}) {
  return (
    <section id={id} className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule={rule} mobileGutter />
      <Container className="relative" mobileGutter>
        <div className="pb-12 pt-[46px] lg:pb-[60px] lg:pt-20">{children}</div>
      </Container>
    </section>
  );
}

/** Section whose content sits on a panel inset 16px (8px mobile) in the column. */
export function PanelSection({
  children,
  className = "",
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />
      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className={`relative overflow-hidden ${className}`}>{children}</div>
        </div>
      </Container>
    </section>
  );
}

/** List row with one of the pricing check badges. */
export function CheckItem({ icon, children, className = "" }: { icon: string; children: React.ReactNode; className?: string }) {
  return (
    <li className={`flex items-center gap-3 ${className}`}>
      <img decoding="async" src={icon} alt="" className="size-6 shrink-0" />
      <span>{children}</span>
    </li>
  );
}
