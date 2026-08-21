export type Waypoint = { x: number; y: number };

export type JourneyMilestone = {
  tag: string;
  title: string;
  body: string;
  /** Normalized (0–1) position of this milestone's number-stump on the background path image, measured against the real Figma export. */
  waypoint: Waypoint;
};

/** Where the boy starts, at the archway, before milestone 1 — measured against the real Figma export. */
export const JOURNEY_START: Waypoint = { x: 0.506, y: 0.117 };

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    tag: "YOUR FIRST MOVE",
    title: "Register on Chesscurve",
    body: "Create your student profile and unlock a structured learning experience build to guild you from very first move.",
    waypoint: { x: 0.481, y: 0.206 },
  },
  {
    tag: "DISCOVER YOUR LEVEL",
    title: "Personal Mentor Evolution",
    body: "Every student begins at the right level through an expert assessment that places them in the idea graduation semester.",
    waypoint: { x: 0.62, y: 0.338 },
  },
  {
    tag: "READY TO LEARN",
    title: "Get Your Welcome Kit",
    body: "Receive your student ID, semester books, platform access, and a dedicated relationship manger to support your journey.",
    waypoint: { x: 0.662, y: 0.441 },
  },
  {
    tag: "LEVEL UP EVERY SEMESTER",
    title: "Progress Every Semester",
    body: "Attend live classes, solve puzzles, complete assessments, and steadily unlock the next stage of your graduation journey.",
    waypoint: { x: 0.534, y: 0.528 },
  },
  {
    tag: "EVERY MILESTONE MATTERS",
    title: "Parents Stay Connected",
    body: "Regular mentor meetings and progress updates ensure parents always know how their child is growing.",
    waypoint: { x: 0.524, y: 0.638 },
  },
  {
    tag: "ACHIEVE YOUR GRADUATION",
    title: "Earn Your ChessCurve Degree",
    body: "Successfully complete every semester and graduate with an achievement that reflects your dedication and progress.",
    waypoint: { x: 0.534, y: 0.713 },
  },
  {
    tag: "CELEBRATE YOUR SUCCESS",
    title: "Graduate Together",
    body: "Join students from across India at the annual graduation ceremony and receive your official ChessCurve Passport.",
    waypoint: { x: 0.524, y: 0.819 },
  },
  {
    tag: "THE NEXT CHAPTER BEGINS",
    title: "Step Into FIDE Chess",
    body: "Take your skills beyond the classroom by competing in official FIDE-rated tournaments with confidence.",
    waypoint: { x: 0.662, y: 0.888 },
  },
];
