export type DimensionId = "tendencies" | "situations" | "emotions";
export type DiagramSelection = DimensionId | "coherence";

export interface Point {
  x: number;
  y: number;
}

export interface ConnectionGeometry {
  id: string;
  from: DimensionId;
  to: DimensionId;
  start: Point;
  control: Point;
  end: Point;
  emphasized: boolean;
}

export const diagramViewBox = "0 0 1230 1340";
export const nodeRadius = 168;
export const nodePositions: Record<DiagramSelection, Point> = {
  tendencies: { x: 178, y: 400 },
  situations: { x: 1052, y: 400 },
  emotions: { x: 615, y: 1157.5 },
  coherence: { x: 615, y: 652.5 },
};

const centroid = nodePositions.coherence;
const orderedPairs: [DimensionId, DimensionId, boolean][] = [
  ["tendencies", "situations", true],
  ["situations", "emotions", true],
  ["emotions", "tendencies", false],
];

function subtract(a: Point, b: Point): Point {
  return { x: a.x - b.x, y: a.y - b.y };
}

function normalize(point: Point): Point {
  const length = Math.hypot(point.x, point.y);
  return { x: point.x / length, y: point.y / length };
}

function connection(
  from: DimensionId,
  to: DimensionId,
  emphasized: boolean,
  bow: number,
  direction: number,
): ConnectionGeometry {
  const source = nodePositions[from];
  const target = nodePositions[to];
  const directionToTarget = normalize(subtract(target, source));
  const midpoint = {
    x: (source.x + target.x) / 2,
    y: (source.y + target.y) / 2,
  };
  const outward = normalize(subtract(midpoint, centroid));
  const sourceRadius = nodeRadius;
  const targetRadius = nodeRadius;

  return {
    id: `${from}-${to}`,
    from,
    to,
    start: {
      x: source.x + directionToTarget.x * sourceRadius,
      y: source.y + directionToTarget.y * sourceRadius,
    },
    control: {
      x: midpoint.x + outward.x * bow + outward.y * direction * 18,
      y: midpoint.y + outward.y * bow - outward.x * direction * 18,
    },
    end: {
      x: target.x - directionToTarget.x * targetRadius,
      y: target.y - directionToTarget.y * targetRadius,
    },
    emphasized,
  };
}

export const connectionGeometry = orderedPairs.flatMap(([from, to, emphasized]) => [
  connection(from, to, emphasized, 320, -1),
  connection(to, from, false, 390, 1),
]);

export function connectionPath({ start, control, end }: ConnectionGeometry) {
  return `M ${start.x} ${start.y} Q ${control.x} ${control.y} ${end.x} ${end.y}`;
}

export function pointOnConnection(
  { start, control, end }: ConnectionGeometry,
  progress: number,
): Point {
  const inverse = 1 - progress;
  return {
    x: inverse * inverse * start.x + 2 * inverse * progress * control.x + progress * progress * end.x,
    y: inverse * inverse * start.y + 2 * inverse * progress * control.y + progress * progress * end.y,
  };
}
