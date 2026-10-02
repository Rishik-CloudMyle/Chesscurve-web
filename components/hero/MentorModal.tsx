"use client";

import { useEffect } from "react";

export type MentorBullet = {
  bold?: string;
  text: string;
};

export type MentorData = {
  name: string;
  title: string;
  titleColor: string;
  blobColor: string;
  photo: string;
  bio: string;
  bullets: MentorBullet[];
};

/* Figma "Model box" (nodes 1159:1403 / 1159:1985).
   Card = "Model inner": 1350 × 683, 32px radius. Left "Frame" 582 × 683
   (faint chessboard, tinted blob, portrait with a white sticker rim). Right
   "Content" 768 × 683, 40px padding. The whole card is rendered at native
   size and scaled to fit the viewport so the layout stays pixel-exact. */

const CARD_W = 1350;
const CARD_H = 683;
const PANEL_W = 582;

const GRAIN =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='120' height='120' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E";

const CHESS =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72'%3E%3Crect x='36' width='36' height='36' fill='%23f4f4f4'/%3E%3Crect y='36' width='36' height='36' fill='%23f4f4f4'/%3E%3C/svg%3E\")";

const PHOTO_RIM =
  "drop-shadow(3px 0 0 #fff) drop-shadow(-3px 0 0 #fff) drop-shadow(0 3px 0 #fff) drop-shadow(0 -3px 0 #fff) drop-shadow(2px 2px 0 #fff) drop-shadow(-2px 2px 0 #fff) drop-shadow(2px -2px 0 #fff) drop-shadow(-2px -2px 0 #fff) drop-shadow(0 24px 30px rgba(0,0,0,0.18))";

/** Scalloped verification seal + check — Figma "Layer 2" badge. */
function SealCheck() {
  return (
    <svg width="24" height="24" viewBox="0 0 21.794 21.795" fill="none" aria-hidden className="shrink-0">
      <path
        d="M19.707 8.09C19.5179 7.94516 19.3701 7.75318 19.2785 7.53328C19.1869 7.31338 19.1546 7.07328 19.185 6.837C19.436 4.874 19.279 3.727 18.672 3.122C18.065 2.515 16.919 2.356 14.957 2.61C14.7206 2.64024 14.4805 2.60784 14.2606 2.51605C14.0407 2.42426 13.8487 2.27631 13.704 2.087C12.576 0.644 11.71 0 10.895 0C10.082 0 9.215 0.643 8.087 2.085C7.94169 2.27338 7.74982 2.42068 7.53029 2.51238C7.31076 2.60409 7.07114 2.63704 6.835 2.608C4.32 2.282 3.527 2.71 3.119 3.118C2.513 3.724 2.356 4.87 2.607 6.835C2.63735 7.07128 2.60511 7.31138 2.5135 7.53128C2.42189 7.75118 2.27413 7.94316 2.085 8.088C0.643 9.214 0 10.08 0 10.895C0 11.711 0.643 12.577 2.087 13.705C2.27597 13.8498 2.42363 14.0416 2.51523 14.2613C2.60684 14.481 2.63917 14.7209 2.609 14.957C2.358 16.92 2.515 18.067 3.122 18.672C3.728 19.278 4.872 19.437 6.837 19.184C7.07329 19.1548 7.31313 19.1876 7.53285 19.2794C7.75257 19.3711 7.9446 19.5185 8.09 19.707C9.218 21.15 10.085 21.795 10.899 21.795C11.712 21.795 12.579 21.151 13.707 19.709C13.8524 19.5205 14.0444 19.3731 14.2642 19.2814C14.4839 19.1896 14.7237 19.1568 14.96 19.186C17.473 19.51 18.266 19.084 18.675 18.676C19.281 18.07 19.438 16.924 19.187 14.959C19.1566 14.7227 19.1889 14.4826 19.2805 14.2627C19.3721 14.0428 19.5199 13.8508 19.709 13.706C21.151 12.58 21.794 11.714 21.794 10.899C21.794 10.083 21.151 9.218 19.707 8.09Z"
        fill="#ec1380"
      />
      <path
        d="M8.917 14.027L7.103 12.213C6.86649 11.9762 6.73365 11.6552 6.73365 11.3205C6.73365 10.9858 6.86649 10.6648 7.103 10.428C7.33985 10.1912 7.66107 10.0582 7.996 10.0582C8.33093 10.0582 8.65215 10.1912 8.889 10.428L9.762 11.299L12.897 7.815C13.008 7.69166 13.1421 7.59139 13.2918 7.51991C13.4415 7.44844 13.6039 7.40716 13.7695 7.39843C13.9352 7.3897 14.101 7.41369 14.2574 7.46904C14.4137 7.52439 14.5577 7.61001 14.681 7.721C14.9298 7.94504 15.0794 8.2587 15.0971 8.59304C15.1147 8.92738 14.9989 9.25504 14.775 9.504L10.748 13.979C10.6333 14.1063 10.4939 14.2089 10.3383 14.2806C10.1827 14.3523 10.0141 14.3916 9.84281 14.3961C9.67152 14.4006 9.50111 14.3702 9.34195 14.3067C9.18279 14.2433 9.03821 14.1481 8.917 14.027Z"
        fill="#f2f2f2"
      />
    </svg>
  );
}

export default function MentorModal({
  mentor,
  onClose,
}: {
  mentor: MentorData | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!mentor) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mentor, onClose]);

  if (!mentor) return null;

  const sheen =
    "linear-gradient(180deg,rgba(255,255,255,0.2) 0%,rgba(255,255,255,0) 100%),linear-gradient(90deg,#fff,#fff)";

  const closeIcon = (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M18 6L6 18M6 6l12 12" stroke="#0b0b0b" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );

  return (
    <>
      {/* ---------- mobile (< lg): full-screen sheet ----------
         Figma "Model box" (5564:4651 / 5564:5367). The desktop card below is a
         fixed 1350 × 683 that gets CSS-scaled to fit — at 390px that scale is
         ~0.26, which rendered the 48px name at roughly 12px and made the whole
         modal unreadable on a phone. */}
      <div className="fixed inset-0 z-[100] flex flex-col bg-white animate-[modal-fade_0.2s_ease-out] lg:hidden">
        <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain pt-14">
          {/* portrait band. Figma's 390 × 323 band clipped the top of the head (the
             portrait is 2:3, so sized by width it overflowed the band) — the band
             is now a fixed height and the portrait is sized by HEIGHT, so the
             whole head always fits, on phones and tablets alike. */}
          <div className="relative h-[400px] w-full shrink-0 overflow-hidden bg-white sm:h-[460px]">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ backgroundColor: "#ffffff", backgroundImage: CHESS, backgroundSize: "72px 72px" }}
            />
            <div
              className="absolute bottom-[-8%] left-1/2 aspect-square h-[83%] -translate-x-1/2 overflow-hidden rounded-full"
              style={{ backgroundColor: mentor.blobColor }}
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-50 mix-blend-overlay"
                style={{ backgroundImage: `url("${GRAIN}")`, backgroundSize: "180px 180px" }}
              />
            </div>
            <img decoding="sync"
              src={mentor.photo}
              alt={mentor.name}
              className="absolute bottom-0 left-1/2 h-[94%] w-auto max-w-none -translate-x-1/2"
              style={{ filter: PHOTO_RIM }}
            />
          </div>

          <div className="flex flex-col gap-6 px-5 pb-6 pt-8">
            <div className="flex flex-col gap-5">
              <p
                className="text-[12px] font-semibold uppercase leading-3 tracking-[0.04em]"
                style={{ color: mentor.titleColor }}
              >
                {mentor.title}
              </p>
              <h2
                className="text-[32px] italic leading-[38px] tracking-[-0.03em] text-[#0b0b0b]"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                {mentor.name}
              </h2>
              <p className="text-[15px] leading-6 text-[#535353]">{mentor.bio}</p>
            </div>

            <div className="h-px w-full bg-[#e6e6e6]" />

            <div className="flex flex-col gap-5">
              <p className="text-[12px] uppercase leading-3 tracking-[0.04em] text-[#535353]">
                Why he is different:
              </p>
              <ul className="flex flex-col gap-3">
                {mentor.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5">
                      <SealCheck />
                    </span>
                    <p className="min-w-0 flex-1 text-[15px] leading-6 text-[#0b0b0b]">
                      {b.bold && (
                        <span className="font-semibold">
                          {b.bold}
                          {b.text ? " " : ""}
                        </span>
                      )}
                      {b.text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* pinned CTA bar — Figma "CTA" 390 × 80 */}
        <div className="shrink-0 border-t border-[#e6e6e6] p-4">
          <button
            type="button"
            onClick={onClose}
            className="h-12 w-full rounded-[10px] border border-[#e6e6e6] bg-white text-[15px] font-semibold leading-6 text-[#0b0b0b] transition-colors active:bg-[#f5f5f5]"
          >
            Watch video
          </button>
        </div>

        <button
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 flex size-12 items-center justify-center rounded-[10px] transition-colors active:bg-[#f2f2f2]"
        >
          {closeIcon}
        </button>
      </div>

      {/* ---------- desktop (lg+): the native-size card, scaled to fit ---------- */}
      <div
        className="fixed inset-0 z-[100] hidden items-center justify-center bg-[rgba(18,19,71,0.85)] p-4 backdrop-blur-[3px] animate-[modal-fade_0.2s_ease-out] lg:flex"
        onClick={onClose}
      >
        <div
          style={{
            transform: `scale(min(1, calc((100vw - 40px) / ${CARD_W}px), calc((100vh - 40px) / ${CARD_H}px)))`,
          }}
        >
        <div
          className="relative flex animate-[modal-pop_0.25s_cubic-bezier(0.22,1,0.36,1)] overflow-hidden rounded-[32px] bg-white shadow-2xl"
          style={{ width: CARD_W, height: CARD_H }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* ---- portrait panel — Figma "Frame" 1159:1445 (582 × 683) ---- */}
          <div className="relative shrink-0 overflow-hidden bg-white" style={{ width: PANEL_W }}>
            {/* faint chessboard, top ~437px, softly fading out */}
            <div
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 h-[437px] w-full"
              style={{
                backgroundColor: "#ffffff",
                backgroundImage: CHESS,
                backgroundSize: "72px 72px",
                maskImage: "linear-gradient(to bottom, #000 0%, #000 62%, transparent 100%)",
                WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 62%, transparent 100%)",
              }}
            />
            {/* tinted blob — a full 520px circle centred in the 582px panel (Figma’s 608px blob was wider than the panel, so its sides and bottom were clipped) */}
            <div
              className="absolute bottom-[24px] left-1/2 size-[520px] -translate-x-1/2 overflow-hidden rounded-full"
              style={{ backgroundColor: mentor.blobColor }}
            >
              <div
                aria-hidden
                className="absolute inset-0 opacity-50 mix-blend-overlay"
                style={{ backgroundImage: `url("${GRAIN}")`, backgroundSize: "220px 220px" }}
              />
            </div>
            {/* portrait — 460 × 690, anchored to the bottom, white sticker rim */}
            <img decoding="sync"
              src={mentor.photo}
              alt={mentor.name}
              className="absolute bottom-[-60px] left-1/2 h-[690px] w-[460px] max-w-none -translate-x-1/2 object-cover object-bottom"
              style={{ filter: PHOTO_RIM }}
            />
          </div>

          {/* ---- content panel — Figma "Content" 1159:1449 (768 × 683, p-40) ---- */}
          <div className="flex flex-1 flex-col p-10">
            {/* title */}
            <div className="flex flex-col gap-2 pb-6">
              <p className="text-[12px] font-semibold leading-4" style={{ color: mentor.titleColor }}>
                {mentor.title}
              </p>
              <h2
                className="text-[48px] italic leading-[1.1] tracking-[-0.48px] text-[#00063d]"
                style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
              >
                {mentor.name}
              </h2>
              <p className="max-w-[460px] text-[16px] leading-6 tracking-[-0.16px] text-[#4d5177]">
                {mentor.bio}
              </p>
            </div>

            <div className="h-px w-full bg-[#e6e6e6]" />

            {/* why he is different */}
            <div className="flex flex-1 flex-col gap-5 py-6">
              <p className="text-[12px] leading-4 tracking-[-0.12px] text-[#4d5177]">
                WHY HE IS DIFFERENT:
              </p>
              <ul className="flex flex-col gap-2.5">
                {mentor.bullets.map((b, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-px">
                      <SealCheck />
                    </span>
                    <p className="flex-1 text-[16px] leading-6 tracking-[-0.16px] text-[#00063d]">
                      {b.bold && (
                        <span className="font-semibold">
                          {b.bold}
                          {b.text ? " " : ""}
                        </span>
                      )}
                      {b.text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* close — Figma "Button" 1159:1971 */}
          <button
            aria-label="Close"
            onClick={onClose}
            className="absolute right-6 top-6 flex items-center justify-center rounded-[10px] p-2.5 transition-colors hover:bg-[#f2f2f2]"
            style={{ backgroundImage: sheen }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="#00063d" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>
      </div>
    </>
  );
}
