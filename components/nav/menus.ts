/* Dropdown ("mega menu") content for the top navigation: every item jumps
   straight to that section of the page (anchors added in app/<page>/page.tsx). */

export type MenuItem = { label: string; desc: string; id: string; icon: string };
export type Menu = {
  page: string;
  items: MenuItem[];
  feature: { img: string; title: string; text: string; cta: string };
};

export const MENUS: Record<string, Menu> = {
  "/contact": {
    page: "/contact",
    items: [
      { label: "Call, WhatsApp or Email", desc: "+91 81060 68181 · admin@chesscurve.com", id: "top", icon: "/assets/technology/hub-live.png" },
      { label: "Send us a message", desc: "We reply within 1 day", id: "message", icon: "/assets/program/icon-doubt.png" },
      { label: "What happens next", desc: "Reply → Smart Start → your plan", id: "next", icon: "/assets/program/icon-notes.png" },
      { label: "FAQs", desc: "Demos, fees, languages & more", id: "faqs", icon: "/assets/program/icon-ai.png" },
    ],
    feature: {
      img: "/assets/bot/bot-mascot.webp",
      title: "We'd love to hear from you",
      text: "Or ask Cheeku — it can book your demo too.",
      cta: "Contact us",
    },
  },
  "/technology": {
    page: "/technology",
    items: [
      { label: "Technology Hub", desc: "Everything in one learning platform", id: "tech-hub", icon: "/assets/technology/hub-classroom.png" },
      { label: "Smart Classroom", desc: "Live, interactive digital classes", id: "smart-classroom", icon: "/assets/technology/hub-live.png" },
      { label: "AI Insights", desc: "Move accuracy, blunders & growth reports", id: "ai-insights", icon: "/assets/technology/hub-ai.png" },
      { label: "Built For Everyone", desc: "Student, parent & coach dashboards", id: "built-for", icon: "/assets/technology/hub-progress.png" },
      { label: "Tournament Zone", desc: "Arena battles and leaderboards", id: "tournament-zone", icon: "/assets/technology/hub-tournament.png" },
      { label: "One Connected Ecosystem", desc: "Coach, student and parent in sync", id: "connected", icon: "/assets/technology/hub-badges.png" },
      { label: "Our Purpose", desc: "Technology that supports great coaches", id: "purpose", icon: "/assets/technology/hub-assess.png" },
      { label: "See the Classroom", desc: "A look inside the digital classroom", id: "see-classroom", icon: "/assets/technology/hub-recordings.png" },
    ],
    feature: {
      img: "/assets/technology/hello-robot.webp",
      title: "The Most Advanced AI Chess Classroom",
      text: "Classes, practice, tournaments and progress in one place.",
      cta: "Explore the technology",
    },
  },
  "/gamezone": {
    page: "/gamezone",
    items: [
      { label: "Practice Anytime", desc: "Play AI opponents, Beginner → Advanced", id: "practice", icon: "/assets/gamezone/feat-brain.png" },
      { label: "Puzzle Zone", desc: "Tactical puzzles and streaks", id: "puzzle-zone", icon: "/assets/gamezone/feat-bestmove.png" },
      { label: "Daily Puzzle", desc: "A new challenge every day", id: "daily-puzzle", icon: "/assets/gamezone/chip-habit.png" },
      { label: "Why Game Zone", desc: "Fun, consistent, measurable practice", id: "why-gamezone", icon: "/assets/gamezone/why-measurable.png" },
    ],
    feature: {
      img: "/assets/gamezone/mascot.png",
      title: "Where Practice is Fun & Smart",
      text: "Earn XP, solve puzzles and track every win.",
      cta: "Enter the Game Zone",
    },
  },
  "/why-chesscurve": {
    page: "/why-chesscurve",
    items: [
      { label: "A Clear Path", desc: "Structured learning, not random classes", id: "clear-path", icon: "/assets/why/more-target.svg" },
      { label: "The Right Balance", desc: "Coaching, technology and practice", id: "right-balance", icon: "/assets/why/more-bars.svg" },
      { label: "World-class Coaching", desc: "FIDE-rated, hand-selected coaches", id: "world-class-coaching", icon: "/assets/why/more-medal.svg" },
      { label: "See the Journey", desc: "Every step from first move onwards", id: "see-the-journey", icon: "/assets/why/more-trophy.svg" },
      { label: "The Ecosystem", desc: "Tournaments, league, masterclasses", id: "ecosystem", icon: "/assets/why/eco-tournaments.png" },
      { label: "For Every Child", desc: "Learn in your own language", id: "every-child", icon: "/assets/why/more-brain.svg" },
      { label: "Parents' Journey", desc: "Stay informed at every step", id: "parents-journey", icon: "/assets/why/eco-achievements.png" },
      { label: "More Than Chess", desc: "Focus, confidence and life skills", id: "more-than-chess", icon: "/assets/why/more-bulb.svg" },
    ],
    feature: {
      img: "/assets/why/path-bot.webp",
      title: "Why families choose ChessCurve",
      text: "A real academic path, built by champions.",
      cta: "See why ChessCurve",
    },
  },
  "/": {
    page: "/",
    items: [
      { label: "Programs", desc: "Graduation & Post-Graduation", id: "program", icon: "/assets/program/cert-cap.png" },
      { label: "12 Promises", desc: "A complete chess ecosystem", id: "promises", icon: "/assets/program/cert-crown.png" },
      { label: "AI Classroom", desc: "The most advanced digital classroom", id: "ai-classroom", icon: "/assets/technology/hub-ai.png" },
      { label: "Our Faculty", desc: "Meet our FIDE coaches", id: "faculty", icon: "/assets/why/more-medal.svg" },
      { label: "Success Stories", desc: "Trusted by parents", id: "success-stories", icon: "/assets/why/more-trophy.svg" },
      { label: "Reserve Your Place", desc: "Book your demo", id: "reserve", icon: "/assets/program/icon-class.png" },
    ],
    feature: {
      img: "/assets/bot/founder-boy-tall.webp",
      title: "World's First Digital Chess University",
      text: "From your first move to graduation.",
      cta: "Back to home",
    },
  },

  "/program": {
    page: "/program",
    items: [
      { label: "Our Philosophy", desc: "How we teach — structure over random classes", id: "philosophy", icon: "/assets/program/icon-notes.png" },
      { label: "The Journey", desc: "Graduation & Post-Graduation, stage by stage", id: "program-journey", icon: "/assets/program/cert-crown.png" },
      { label: "Semester Structure", desc: "24 chapters, mid exams and the final exam", id: "semester", icon: "/assets/program/icon-class.png" },
      { label: "What Your Child Gets", desc: "Books, ID card, coach, tournaments & more", id: "benefits", icon: "/assets/program/icon-homework.png" },
      { label: "Milestones & Certificates", desc: "Mid-semester to graduation certificates", id: "certificates", icon: "/assets/program/cert-cap.png" },
      { label: "Learning Formats", desc: "1-on-1, Buddy or Group classes", id: "formats", icon: "/assets/program/format-icon-coach.png" },
      { label: "Smart Start", desc: "Start at the right level, not the beginning", id: "smart-start", icon: "/assets/program/smart-icon-game.png" },
      { label: "Scholarship", desc: "Seats reserved for exceptional students", id: "scholarship-program", icon: "/assets/program/icon-ai.png" },
    ],
    feature: {
      img: "/assets/program/cheeku-graduate.png",
      title: "From First Move to Grandmaster",
      text: "A 6-semester Graduation and 4-semester Post-Graduation path.",
      cta: "Explore the program",
    },
  },
  "/about": {
    page: "/about",
    items: [
      { label: "Vision & Mission", desc: "The world's leading digital chess university", id: "vision", icon: "/assets/about/icon-vision.svg" },
      { label: "Our Story", desc: "Why ChessCurve was started", id: "story", icon: "/assets/about/icon-mission.svg" },
      { label: "Why We Exist", desc: "The gap in traditional chess coaching", id: "why-we-exist", icon: "/assets/about/icon-badge-architect.svg" },
      { label: "Who We Serve", desc: "Beginners, competitors and parents", id: "who-we-serve", icon: "/assets/about/icon-badge-mentor.svg" },
      { label: "Core Values", desc: "Excellence, results, community & more", id: "values", icon: "/assets/about/value-excellence.svg" },
      { label: "Meet the Leaders", desc: "GM Abhijit Gupta & the founding team", id: "leaders", icon: "/assets/about/value-results.svg" },
      { label: "CSR & Impact", desc: "ChessCurve Foundation's social work", id: "csr", icon: "/assets/about/value-impact.svg" },
    ],
    feature: {
      img: "/assets/program/graduation-bot.webp",
      title: "The world's first Digital Chess University",
      text: "Built by champions, for every child who loves chess.",
      cta: "Read our story",
    },
  },
};
