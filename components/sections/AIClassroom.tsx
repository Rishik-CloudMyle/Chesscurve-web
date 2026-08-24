"use client";

import { useState } from "react";
import Reveal from "@/lib/Reveal";
import { Container, Heading } from "../ui";

const TABS = [
  { label: "Dashboard", image: "/assets/ai-classroom/tabs/dashboard.png" },
  { label: "Session", image: "/assets/ai-classroom/tabs/session.png" },
  { label: "Chat Module", image: "/assets/ai-classroom/tabs/chat-module.png" },
  { label: "AI Reports", image: "/assets/ai-classroom/tabs/ai-reports.png" },
  { label: "Game zone", image: "/assets/ai-classroom/tabs/game-zone.png" },
  { label: "Puzzle zone", image: "/assets/ai-classroom/tabs/puzzle-zone.png" },
];

export default function AIClassroom() {
  const [active, setActive] = useState(0);

  return (
    <section id="all-classroom" className="bg-white py-20">
      <Container className="flex flex-col items-center text-center">
        <Reveal className="flex flex-col items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-1.5 pr-4 shadow-sm">
            <img src="/assets/student-pride/graduation-cap.png" alt="" className="h-6 w-6" />
            <span className="text-[15px] text-navy">Power AI Classroom</span>
          </span>
          <Heading>
            The most advanced <em>AI digital chess classroom.</em>
          </Heading>
          <p className="max-w-xl text-lg leading-7 tracking-[-0.18px] text-ink-soft">
            Dashboard. Analytics. Homework. Parent view. Tournament pathway. All in one alive,
            floating workspace.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex w-full flex-col items-center gap-5">
          <div className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-line bg-white p-1 shadow-sm">
            {TABS.map((tab, i) => (
              <button
                key={tab.label}
                onClick={() => setActive(i)}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  i === active
                    ? "bg-[#9c33ff] text-white shadow-[0_1px_2px_0_rgba(14,18,27,0.24),0_0_0_1px_#9c33ff]"
                    : "text-ink-soft hover:text-navy"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full" style={{ aspectRatio: "1280 / 560" }}>
            <img
              src="/assets/ai-classroom/deco/blob-left.svg"
              alt=""
              className="pointer-events-none absolute"
              style={{
                left: "-4%",
                top: "-15%",
                width: "26%",
                transform: "rotate(-18.7deg)",
              }}
            />
            <img
              src="/assets/ai-classroom/deco/blob-right.svg"
              alt=""
              className="pointer-events-none absolute"
              style={{ left: "74.1%", top: "18.75%", width: "18%" }}
            />
            <img
              src="/assets/ai-classroom/deco/star-small.svg"
              alt=""
              className="pointer-events-none absolute"
              style={{ left: "12.6%", top: "50%", width: "4.9%" }}
            />

            <div className="absolute inset-0 mx-auto flex w-full max-w-[888px] items-center justify-center overflow-hidden rounded-2xl border border-line bg-white shadow-lg">
              <img
                key={TABS[active].image}
                src={TABS[active].image}
                alt={`ChessCurve AI classroom — ${TABS[active].label}`}
                className="w-full animate-[card-in_0.35s_ease-out]"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
