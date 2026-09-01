export type JourneyMilestone = {
  tag: string;
  title: string;
  body: string;
  /** Normalized (0-1) position along the road's total length. */
  y: number;
  scene: string;
  /** Numbered checkpoint flag planted on the road at this milestone. */
  marker: string;
};

// Figma "Journey section" (node 1152:746): the gate/arch (image 2557) is
// 383px wide, centred on the content column, and its base sits right at the
// first pixel of the road — the boy starts the walk standing underneath it.
// A tiny fraction keeps the arch anchored to the road start while leaving the
// walker's fade-in math (ARCH_T) intact.
export const JOURNEY_ARCH = { y: 0.004, src: "/assets/journey/arch.webp" };

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    tag: "YOUR FIRST MOVE",
    title: "Register on Chesscurve",
    body: "Create your student profile and unlock a structured learning experience build to guild you from very first move.",
    y: 0.226,
    scene: "/assets/journey/scene-1.webp",
    marker: "/assets/journey/marker-1.webp",
  },
  {
    tag: "DISCOVER YOUR LEVEL",
    title: "Personal Mentor Evolution",
    body: "Every student begins at the right level through an expert assessment that places them in the idea graduation semester.",
    y: 0.325,
    scene: "/assets/journey/scene-2.webp",
    marker: "/assets/journey/marker-2.webp",
  },
  {
    tag: "READY TO LEARN",
    title: "Get Your Welcome Kit",
    body: "Receive your student ID, semester books, platform access, and a dedicated relationship manger to support your journey.",
    y: 0.446,
    scene: "/assets/journey/scene-3.webp",
    marker: "/assets/journey/marker-3.webp",
  },
  {
    tag: "LEVEL UP EVERY SEMESTER",
    title: "Progress Every Semester",
    body: "Attend live classes, solve puzzles, complete assessments, and steadily unlock the next stage of your graduation journey.",
    y: 0.531,
    scene: "/assets/journey/scene-4.webp",
    marker: "/assets/journey/marker-4.webp",
  },
  {
    tag: "EVERY MILESTONE MATTERS",
    title: "Parents Stay Connected",
    body: "Regular mentor meetings and progress updates ensure parents always know how their child is growing.",
    y: 0.63,
    scene: "/assets/journey/scene-5.webp",
    marker: "/assets/journey/marker-5.webp",
  },
  {
    tag: "ACHIEVE YOUR GRADUATION",
    title: "Earn Your ChessCurve Degree",
    body: "Successfully complete every semester and graduate with an achievement that reflects your dedication and progress.",
    y: 0.713,
    scene: "/assets/journey/scene-6.webp",
    marker: "/assets/journey/marker-6.webp",
  },
  {
    tag: "CELEBRATE YOUR SUCCESS",
    title: "Graduate Together",
    body: "Join students from across India at the annual graduation ceremony and receive your official ChessCurve Passport.",
    y: 0.823,
    scene: "/assets/journey/scene-7.webp",
    marker: "/assets/journey/marker-7.webp",
  },
  {
    tag: "THE NEXT CHAPTER BEGINS",
    title: "Step Into FIDE Chess",
    body: "Take your skills beyond the classroom by competing in official FIDE-rated tournaments with confidence.",
    y: 0.936,
    scene: "/assets/journey/scene-8.webp",
    marker: "/assets/journey/marker-8.webp",
  },
];
