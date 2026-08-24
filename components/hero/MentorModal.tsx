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

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[rgba(0,6,61,0.9)] p-4 animate-[modal-fade_0.2s_ease-out]"
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-[1100px] animate-[modal-pop_0.25s_cubic-bezier(0.22,1,0.36,1)] overflow-hidden rounded-[32px] bg-white shadow-2xl md:max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* photo side */}
        <div className="relative hidden w-[42%] shrink-0 overflow-hidden bg-white md:block">
          <div
            className="absolute bottom-[-25%] left-1/2 h-[110%] w-[110%] -translate-x-1/2 rounded-full"
            style={{ backgroundColor: mentor.blobColor }}
          />
          <img
            src={mentor.photo}
            alt={mentor.name}
            className="absolute bottom-0 left-1/2 h-[95%] w-auto -translate-x-1/2 object-contain object-bottom"
          />
        </div>

        {/* content side */}
        <div className="flex max-h-[85vh] flex-1 flex-col overflow-y-auto p-6 sm:p-10">
          <div className="flex flex-col gap-2 pb-6">
            <p className="text-xs font-semibold" style={{ color: mentor.titleColor }}>
              {mentor.title.toUpperCase()}
            </p>
            <h2 className="font-hand text-3xl italic text-navy sm:text-[40px]">{mentor.name}</h2>
            <p className="max-w-[460px] text-ink-soft">{mentor.bio}</p>
          </div>
          <div className="h-px w-full bg-line" />
          <div className="flex flex-1 flex-col gap-5 py-6">
            <p className="text-xs tracking-wide text-ink-soft">WHY {mentor.name.split(" ")[0].toUpperCase()} IS DIFFERENT:</p>
            <ul className="flex flex-col gap-2.5">
              {mentor.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="mt-0.5 shrink-0">
                    <circle cx="12" cy="12" r="10" fill="#22c55e" fillOpacity="0.12" />
                    <path d="M8 12.5l2.5 2.5L16 9" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <p className="text-base leading-6 text-navy">
                    {b.bold && <span className="font-semibold">{b.bold} </span>}
                    {b.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <button className="w-fit rounded-[10px] border border-[#cccdd8] bg-gradient-to-b from-white/20 to-transparent bg-white px-4 py-3 text-sm font-semibold text-navy shadow-sm transition-colors hover:bg-paper-muted">
            Watch video
          </button>
        </div>

        <button
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-[10px] border border-white/30 bg-white/90 shadow-sm transition-colors hover:bg-white sm:right-6 sm:top-6"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6l12 12" stroke="#00063d" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
