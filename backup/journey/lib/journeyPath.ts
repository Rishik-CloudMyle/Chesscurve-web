export type PathPoint = { x: number; y: number };

type BuiltPath = {
  /** SVG path `d` attribute, passing exactly through every input point. */
  d: string;
  /** For each input point, its position (0-1) along the path's total arc length. */
  pointT: number[];
  totalLength: number;
};

const SEGMENTS_PER_CURVE = 24;

/**
 * Converts an ordered list of waypoints into a smooth SVG path that passes
 * through every point (uniform Catmull-Rom, converted to cubic Beziers),
 * plus each waypoint's arc-length position — the same metric MotionPathPlugin
 * uses internally, so the walker's position and milestone reveal thresholds
 * can't drift apart.
 */
export function buildJourneyPath(points: PathPoint[]): BuiltPath {
  if (points.length < 2) {
    return { d: "", pointT: points.map(() => 0), totalLength: 0 };
  }

  const cubics: [PathPoint, PathPoint, PathPoint, PathPoint][] = [];

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];

    const c1: PathPoint = {
      x: p1.x + (p2.x - p0.x) / 6,
      y: p1.y + (p2.y - p0.y) / 6,
    };
    const c2: PathPoint = {
      x: p2.x - (p3.x - p1.x) / 6,
      y: p2.y - (p3.y - p1.y) / 6,
    };

    cubics.push([p1, c1, c2, p2]);
  }

  let d = `M ${points[0].x} ${points[0].y}`;
  for (const [, c1, c2, p2] of cubics) {
    d += ` C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${p2.x} ${p2.y}`;
  }

  // Flatten every cubic into a polyline to measure cumulative arc length,
  // recording the running length at each original waypoint.
  const pointT: number[] = [0];
  let totalLength = 0;
  let prev = points[0];

  for (const [p0, c1, c2, p2] of cubics) {
    for (let s = 1; s <= SEGMENTS_PER_CURVE; s++) {
      const t = s / SEGMENTS_PER_CURVE;
      const mt = 1 - t;
      const x =
        mt * mt * mt * p0.x +
        3 * mt * mt * t * c1.x +
        3 * mt * t * t * c2.x +
        t * t * t * p2.x;
      const y =
        mt * mt * mt * p0.y +
        3 * mt * mt * t * c1.y +
        3 * mt * t * t * c2.y +
        t * t * t * p2.y;
      totalLength += Math.hypot(x - prev.x, y - prev.y);
      prev = { x, y };
    }
    pointT.push(totalLength);
  }

  return {
    d,
    pointT: totalLength > 0 ? pointT.map((len) => len / totalLength) : pointT,
    totalLength,
  };
}
