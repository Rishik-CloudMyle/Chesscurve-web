/**
 * Every place on the website Cheeku can open and point at while it explains
 * (the `show_on_site` tool). Shared by the server (Cheeku's instructions and
 * tool definition) and the browser (navigating, scrolling, highlighting).
 *
 * A target is found on its page either by an element `id` or by a phrase
 * from its section heading (`heading`) — matched on letters only, so line
 * breaks and styling inside headings don't matter. If a heading on the site
 * is reworded, update the phrase here.
 *
 * Pricing is deliberately NOT a target: Cheeku never shares prices.
 */

export type SiteTarget = {
  page: string;
  /** what the visitor sees it called */
  label: string;
  /** what's there — tells Cheeku when to show it */
  about: string;
  id?: string;
  heading?: string;
  /** an FAQ section: the tool may also open one question */
  faq?: boolean;
  /** shown only on wide screens */
  desktopOnly?: boolean;
};

export const SITE_TARGETS: Record<string, SiteTarget> = {
  // ---------- Home (/) ----------
  contact: { page: "/contact", id: "top", label: "Contact Us", about: "Phone +91 81060 68181, WhatsApp, email admin@chesscurve.com, office addresses" },
  contact_form: { page: "/contact", id: "message", label: "Contact Us – send a message", about: "The contact form: send the team a message; reply within 1 day" },
  home_top: { page: "/", id: "top", label: "Home", about: "Pre-registration is open; GM Abhijit Gupta, Chief Chess Mentor" },
  home_struggle: { page: "/", id: "struggle", label: "Home – the common struggle", about: "Problems parents face with ordinary chess classes" },
  home_programs: { page: "/", id: "program", label: "Home – Programs", about: "Graduation and Post-Graduation programs overview, ages, semesters" },
  home_ai_classroom: { page: "/", id: "ai-classroom", label: "Home – AI Digital Classroom", about: "The AI digital chess classroom features" },
  home_ecosystem: { page: "/", heading: "More than Classes", label: "Home – Complete Chess Ecosystem", about: "Everything around the classes: tournaments, reports, community" },
  home_countries: { page: "/", heading: "Empowering minds across", label: "Home – Countries", about: "Students across 50+ countries" },
  home_registration: { page: "/", id: "reserve", label: "Home – Registration form", about: "The full registration form to reserve a place", desktopOnly: true },
  home_scholarship: { page: "/", heading: "Need Financial Assistance", label: "Home – Scholarship", about: "Scholarship seats for exceptional students" },
  home_comparison: { page: "/", id: "comparison", label: "Home – Why ChessCurve wins", about: "ChessCurve compared with traditional academies" },
  home_faq: { page: "/", id: "faqs", label: "Home – FAQs", faq: true, about: "FAQs: what's different, age group (4+), how Graduation works, FIDE coaches, progress tracking, membership, free sessions & refund, already-rated players" },

  // ---------- Program (/program) ----------
  program_top: { page: "/program", id: "top", label: "Program page", about: "From First Move to Grandmaster — the program overview" },
  program_philosophy: { page: "/program", heading: "Learn with Purpose", label: "Program – Our philosophy", about: "Learn with purpose, graduate with pride" },
  program_journey: { page: "/program", id: "journey", label: "Program – Graduation & Post-Graduation", about: "The two programs: semesters, rating ranges, who each is for, certificates" },
  program_semester: { page: "/program", heading: "A Semester has a Beginning", label: "Program – How a semester works", about: "24 chapters in 3 blocks, 45-minute classes, homework, mid exams, final exam" },
  program_child_receives: { page: "/program", heading: "Much More than a", label: "Program – What your child receives", about: "Books, ID card, coach, tournaments, meetings, masterclasses; after graduation benefits" },
  program_certificates: { page: "/program", heading: "Official Academic Milestones", label: "Program – Certificates", about: "Mid-Semester, Graduation and Post-Graduation certificates" },
  program_formats: { page: "/program", heading: "Same Curriculum", label: "Program – Learning formats", about: "1-on-1, Buddy and Group classes compared" },
  program_smart_start: { page: "/program", heading: "Start at the Right Level", label: "Program – Smart Start", about: "Placement assessment: game performance, puzzles, accuracy, coach evaluation" },
  program_scholarship: { page: "/program", heading: "Need Financial Assistance", label: "Program – Scholarship", about: "Scholarship and how to apply" },
  program_faq: { page: "/program", id: "faqs", label: "Program – FAQs", faq: true, about: "Program FAQs: which program, starting level, mentor evaluation, semesters, chapters, exams, after Graduation, Post-Graduation eligibility" },

  // ---------- Technology (/technology) ----------
  tech_top: { page: "/technology", id: "top", label: "Technology page", about: "The most advanced digital classroom" },
  tech_hub: { page: "/technology", heading: "Everything Your Child Needs", label: "Technology – All-in-one platform", about: "Live classes, AI feedback, practice, tournaments, assessments, recordings" },
  tech_smart_classroom: { page: "/technology", heading: "A Smarter Classroom", label: "Technology – Smart classroom", about: "How the live digital classroom works" },
  tech_ai_insights: { page: "/technology", heading: "AI That Helps Students", label: "Technology – AI insights", about: "Move accuracy, blunder detection, best moves, growth reports" },
  tech_built_for: { page: "/technology", heading: "Built for", label: "Technology – For students, parents, coaches", about: "Student, parent and coach dashboards; parent reports" },
  tech_tournaments: { page: "/technology", heading: "Learn. Practice", label: "Technology – Tournament zone", about: "Tournaments, arena battles, leaderboards, league" },
  tech_connected: { page: "/technology", heading: "Everything Connected", label: "Technology – Everything connected", about: "One connected ecosystem vs separate apps" },
  tech_purpose: { page: "/technology", heading: "Technology With a Purpose", label: "Technology – Purpose", about: "Technology supports coaches, never replaces them" },
  tech_see_classroom: { page: "/technology", id: "see-classroom", label: "Technology – See the classroom", about: "A look inside the classroom" },
  tech_faq: { page: "/technology", id: "faqs", label: "Technology – FAQs", faq: true, about: "General FAQs" },

  // ---------- Game Zone (/gamezone) ----------
  gamezone_top: { page: "/gamezone", id: "top", label: "Game Zone", about: "Practice made fun and smart" },
  gamezone_practice: { page: "/gamezone", heading: "Practice Anytime", label: "Game Zone – Play vs AI", about: "Play AI opponents from beginner to advanced with move feedback" },
  gamezone_puzzles: { page: "/gamezone", heading: "Train Your Brain", label: "Game Zone – Puzzle zone", about: "Tactical puzzles and streaks" },
  gamezone_daily: { page: "/gamezone", heading: "One Puzzle a Day", label: "Game Zone – Daily puzzle", about: "A new puzzle every day" },
  gamezone_why: { page: "/gamezone", heading: "Make practice fun", label: "Game Zone – Why it works", about: "Fun, competitive, measurable practice; XP and progress" },
  gamezone_faq: { page: "/gamezone", id: "faqs", label: "Game Zone – FAQs", faq: true, about: "General FAQs" },

  // ---------- Why ChessCurve (/why-chesscurve) ----------
  why_top: { page: "/why-chesscurve", id: "top", label: "Why ChessCurve", about: "More than chess — a learning ecosystem" },
  why_path: { page: "/why-chesscurve", id: "structured", label: "Why – A clear path", about: "Every semester has a purpose; milestones and certificates" },
  why_balance: { page: "/why-chesscurve", heading: "The Right Balance", label: "Why – Human expertise + AI", about: "Coaches plus AI working together" },
  why_coaches: { page: "/why-chesscurve", heading: "Learn from Coaches", label: "Why – World-class coaching", about: "FIDE-rated coaches who develop players" },
  why_journey: { page: "/why-chesscurve", heading: "Just Attend Classes", label: "Why – See the journey", about: "Progress tracking parents can see" },
  why_ecosystem: { page: "/why-chesscurve", heading: "Doesnt End When Class Ends", label: "Why – Beyond class", about: "Practice, tournaments, community after class" },
  why_languages: { page: "/why-chesscurve", heading: "Meets Students Where They Are", label: "Why – Languages", about: "Classes in English, Hindi, Telugu, Tamil, Kannada, Malayalam" },
  why_impact: { page: "/why-chesscurve", heading: "Impact Beyond the Board", label: "Why – CSR impact", about: "ChessCurve Foundation social impact" },
  why_parents: { page: "/why-chesscurve", heading: "Because Parents Are Part", label: "Why – Parents' journey", about: "How parents stay involved" },
  why_rethought: { page: "/why-chesscurve", heading: "Traditional Chess Coaching", label: "Why – Coaching rethought", about: "Traditional coaching vs ChessCurve" },
  why_more: { page: "/why-chesscurve", heading: "Deserves More than Chess", label: "Why – More than chess", about: "Life skills beyond chess" },
  why_faq: { page: "/why-chesscurve", id: "faqs", label: "Why – FAQs", faq: true, about: "General FAQs" },

  // ---------- About (/about) ----------
  about_top: { page: "/about", id: "top", label: "About us", about: "The world's first digital chess university" },
  about_vision: { page: "/about", heading: "Chess is more than a game", label: "About – Vision & mission", about: "Vision and mission" },
  about_story: { page: "/about", heading: "A Journey Built Around", label: "About – Our story", about: "How ChessCurve started" },
  about_why: { page: "/about", heading: "Deserves A Better Way", label: "About – Why ChessCurve exists", about: "The problem with traditional chess learning" },
  about_who: { page: "/about", heading: "Designed for every Stage", label: "About – Who we serve", about: "Beginners to competitive players" },
  about_values: { page: "/about", heading: "Built on Trust", label: "About – Core values", about: "Core values" },
  about_leaders: { page: "/about", id: "coaches", label: "About – Leaders", about: "GM Abhijit Gupta and his achievements" },
  about_csr: { page: "/about", heading: "Learning with Purpose", label: "About – CSR", about: "Social impact" },

  // ---------- Policies ----------
  privacy: { page: "/privacy", id: "top", label: "Privacy Policy", about: "How personal data is collected and protected" },
  terms: { page: "/terms", id: "top", label: "Terms & Conditions", about: "Company policy and terms" },
  refund: { page: "/refund-policy", id: "top", label: "Refund Policy", about: "Cancellation, rescheduling and refunds" },
  refund_14_days: { page: "/refund-policy", heading: "14calendarday", label: "Refund – 14-day money-back", about: "The 14-day money-back request" },
  refund_how: { page: "/refund-policy", heading: "How to request a refund", label: "Refund – How to request", about: "Steps to request a refund" },
  grievance: { page: "/grievance-redressal", id: "top", label: "Grievance Redressal", about: "How to raise a complaint" },
  grievance_contact: { page: "/grievance-redressal", heading: "Official brand contact", label: "Grievance – Contact", about: "Email, phone and address for complaints" },
};

export const TARGET_KEYS = Object.keys(SITE_TARGETS);

/** compact list for Cheeku's instructions */
export const SITE_MAP_TEXT = Object.entries(SITE_TARGETS)
  .map(([k, t]) => `- ${k} → ${t.label}: ${t.about}${t.desktopOnly ? " (desktop only)" : ""}`)
  .join("\n");
