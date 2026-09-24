"use client";

import React from "react";
import Reveal from "@/lib/Reveal";
import PageGrid from "../PageGrid";
import { Container } from "../ui";

const DARK_CHESS_BG =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect x='50' width='50' height='50' fill='%23191a20'/%3E%3Crect y='50' width='50' height='50' fill='%23191a20'/%3E%3C/svg%3E\")";

interface CertificateProps {
  exam: string;
  accentColor: string;
  sealEmoji: string;
  studentName?: string;
}

function CertificateMockup({
  exam,
  accentColor,
  sealEmoji,
  studentName = "Priya Sharma",
}: CertificateProps) {
  return (
    <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[14px] border border-[#d4af37]/40 bg-[#fffdf9] shadow-[0_16px_32px_rgba(0,0,0,0.35)]">
      {/* Background texture lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #d4af37 0px, #d4af37 1px, transparent 1px, transparent 20px)",
        }}
      />

      {/* Double border frame */}
      <div className="pointer-events-none absolute inset-2 rounded-[10px] border border-[#d4af37]/40" />
      <div className="pointer-events-none absolute inset-3.5 rounded-[8px] border-[0.5px] border-[#d4af37]/20" />

      {/* Corner ribbons */}
      <div className="absolute top-0 left-0 w-14 h-14 pointer-events-none overflow-hidden">
        <div className="w-20 h-4 bg-gradient-to-r from-[#b4882e] to-[#f3cf7a] -rotate-45 -translate-x-5 translate-y-2.5 opacity-80" />
      </div>
      <div className="absolute top-0 right-0 w-14 h-14 pointer-events-none overflow-hidden">
        <div className="w-20 h-4 bg-gradient-to-l from-[#b4882e] to-[#f3cf7a] rotate-45 translate-x-5 translate-y-2.5 opacity-80" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-between p-4 sm:p-5">
        {/* Top: Logo + accent line */}
        <div className="flex flex-col items-center gap-1 w-full">
          <div className="flex items-center gap-1.5">
            <span className="text-[14px]">♙</span>
            <span className="font-bold text-[13px] tracking-tight text-[#111]">chesscurve</span>
          </div>
          <div className="w-20 h-[1.5px] mt-1" style={{ background: `linear-gradient(90deg, transparent, ${accentColor}, transparent)` }} />
        </div>

        {/* Middle: Certificate text */}
        <div className="flex flex-col items-center text-center gap-0.5">
          <p className="text-[7px] sm:text-[8px] uppercase tracking-[2.5px] font-semibold text-[#999]">
            Certificate of Completion
          </p>
          <p
            className="text-[16px] sm:text-[20px] font-bold text-[#0b0b0b] tracking-tight"
            style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
          >
            {studentName}
          </p>
          <div className="w-28 h-[1px] bg-gradient-to-r from-transparent via-[#d4af37] to-transparent my-1" />
          <p className="text-[7px] sm:text-[8px] uppercase tracking-wider text-[#888]">
            Has successfully completed
          </p>
          <p className="text-[8px] sm:text-[9.5px] font-bold uppercase tracking-wide mt-0.5" style={{ color: accentColor }}>
            {exam}
          </p>
        </div>

        {/* Bottom: Signature + Seal + QR */}
        <div className="flex items-end justify-between w-full border-t border-[#f0e6d6] pt-2">
          {/* Signature */}
          <div className="text-left">
            <span
              className="block text-[10px] text-[#222] leading-none"
              style={{ fontFamily: "Georgia, serif", fontStyle: "italic" }}
            >
              Abhijeet G.
            </span>
            <span className="text-[7px] text-[#888] block mt-0.5">Grandmaster</span>
          </div>

          {/* Gold Seal */}
          <div className="-translate-y-1 flex size-9 sm:size-10 items-center justify-center rounded-full bg-gradient-to-br from-[#ffd700] via-[#daa520] to-[#b8860b] shadow-[0_4px_8px_rgba(184,134,11,0.4)]">
            <span className="text-[15px]">{sealEmoji}</span>
          </div>

          {/* QR code mock */}
          <div className="flex flex-col items-end gap-0.5">
            <div className="size-7 sm:size-8 rounded-[3px] bg-[#0b0b0b] p-0.5 grid grid-cols-5 gap-[1px]">
              {Array.from({ length: 25 }).map((_, i) => {
                const pattern = [1,1,1,0,1,1,0,1,0,0,1,1,1,0,1,0,1,0,1,0,1,0,0,1,0];
                return (
                  <span
                    key={i}
                    className="rounded-[0.5px]"
                    style={{ backgroundColor: pattern[i] ? "#fff" : "transparent" }}
                  />
                );
              })}
            </div>
            <span className="text-[5.5px] sm:text-[6px] text-[#888]">VERIFIED</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const CERTIFICATES = [
  {
    badge: "Mid-Semester Certificate",
    badgeIcon: "📋",
    accentColor: "#ff6800",
    sealEmoji: "🏅",
    badgeColorClass: "text-[#ff6800]",
    bgClass: "bg-[#fff7f0]",
    borderClass: "border-[#ff6800]/30",
    exam: "MID-EXAM 1 OF THE CHESS CURVE PROGRAM",
  },
  {
    badge: "Graduation Certificate",
    badgeIcon: "🎓",
    accentColor: "#9c33ff",
    sealEmoji: "🌟",
    badgeColorClass: "text-[#9c33ff]",
    bgClass: "bg-[#f9f0ff]",
    borderClass: "border-[#9c33ff]/30",
    exam: "GRADUATION FROM THE CHESS CURVE PROGRAM",
  },
  {
    badge: "Post-Graduation Certificate",
    badgeIcon: "👑",
    accentColor: "#ec1380",
    sealEmoji: "🏆",
    badgeColorClass: "text-[#ec1380]",
    bgClass: "bg-[#fff0f7]",
    borderClass: "border-[#ec1380]/30",
    exam: "POST-GRADUATION OF THE CHESS CURVE PROGRAM",
  },
];

export default function MilestonesCertificates() {
  return (
    <section className="relative bg-[#fcfcfc]">
      <PageGrid chessboard={false} bottomRule mobileGutter />

      {/* Dark panel inset between the column rails (same frame as About's
         Our Story), not a full-bleed band that breaks the rails. */}
      <Container className="relative" mobileGutter>
        <div className="p-2 lg:p-4">
          <div className="relative overflow-hidden bg-[#121316] px-2 py-12 text-white lg:p-16">
            {/* Subtle Checkered Chessboard Grid */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage: DARK_CHESS_BG,
                backgroundSize: "100px 100px",
                backgroundPosition: "center top",
              }}
            />

            {/* Radial glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(236,19,128,0.08) 0%, transparent 70%)",
              }}
            />

            <div className="relative z-10">
              {/* Section Header */}
              <Reveal className="mx-auto flex max-w-[800px] flex-col items-center gap-4 text-center px-4 mb-10 sm:mb-14">
                <div className="inline-flex items-center rounded-full bg-[#ec1380] px-4 py-1.5 shadow-[0px_4px_16px_rgba(236,19,128,0.35)]">
                  <span className="text-[13px] font-semibold text-white">ChessCurve Graduation Certificates</span>
                </div>

                <h2 className="flex flex-col text-[34px] font-medium leading-[1.12] tracking-[-1px] text-white sm:text-[46px] lg:text-[54px] lg:leading-[1.1]">
                  <span>Official Academic Milestones,</span>
                  <span
                    className="bg-[linear-gradient(135deg,#ff8633_0%,#ff6800_100%)] bg-clip-text italic text-transparent font-normal"
                    style={{ fontFamily: "var(--font-dm-serif), Georgia, serif" }}
                  >
                    Recognised at Every Stage.
                  </span>
                </h2>

                <p className="max-w-[580px] text-[15px] leading-7 tracking-[-0.15px] text-[#a1a1aa] sm:text-[17px]">
                  Milestones worth celebrating. Achievements worth remembering.
                </p>
              </Reveal>

              {/* Student Avatar & speech bubble */}
              <Reveal className="mx-auto w-full max-w-[1140px] mb-6">
                <div className="flex items-center gap-4">
                  <div className="relative size-14 sm:size-16 shrink-0 rounded-full bg-[#059669] p-1 shadow-lg ring-4 ring-[#059669]/25">
                    <img
                      src="/assets/prereg/reserve-boy-tight.png"
                      alt="Student Priya smiling"
                      className="size-full rounded-full object-cover"
                    />
                  </div>
                  {/* Speech bubble */}
                  <div className="relative rounded-[14px] bg-white px-4 py-2.5 shadow-[0_4px_16px_rgba(0,0,0,0.2)]">
                    <div className="absolute -left-2 top-1/2 -translate-y-1/2 size-4 bg-white rotate-45 shadow-[-2px_2px_4px_rgba(0,0,0,0.08)]" />
                    <p className="relative z-10 text-[14px] font-semibold text-[#0b0b0b]">I graduated! 🎓</p>
                    <p className="relative z-10 text-[12px] text-[#666]">Priya Sharma — Semester 6, Graduated</p>
                  </div>
                </div>
              </Reveal>

              {/* 3 Certificate Cards in Row */}
              <div className="mx-auto grid w-full max-w-[1140px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {CERTIFICATES.map((cert, idx) => (
                  <Reveal key={idx} delay={idx * 0.1}>
                    <div className="flex flex-col rounded-[22px] border border-[#27272a] bg-[#1a1b20] p-4 sm:p-5 shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all hover:-translate-y-2 hover:shadow-[0_28px_48px_rgba(0,0,0,0.6)]">
                      {/* Header label */}
                      <div className="flex items-center gap-2.5 mb-4 px-0.5">
                        <span className="text-[18px]">{cert.badgeIcon}</span>
                        <div>
                          <span className={`text-[14px] font-semibold text-white tracking-tight block`}>
                            {cert.badge}
                          </span>
                          <span className={`text-[11px] font-medium ${cert.badgeColorClass}`}>
                            Officially recognised
                          </span>
                        </div>
                      </div>

                      {/* Certificate Visual */}
                      <CertificateMockup
                        exam={cert.exam}
                        accentColor={cert.accentColor}
                        sealEmoji={cert.sealEmoji}
                      />

                      {/* Footer info */}
                      <div className="mt-4 flex items-center justify-between px-0.5">
                        <span className="text-[11px] text-[#666]">Verifiable ID • CC-{(idx + 1) * 1234}-{(idx + 1) * 9876}</span>
                        <div className="size-2 rounded-full bg-[#22c55e] shadow-[0_0_6px_rgba(34,197,94,0.6)]" />
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
