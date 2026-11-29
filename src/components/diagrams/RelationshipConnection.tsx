import { motion, useMotionValue } from "framer-motion";
import { useEffect, useRef } from "react";
import type {
  ConnectionGeometry,
  DiagramSelection,
  DimensionId,
} from "./relationshipGeometry";
import { connectionPath, pointOnConnection } from "./relationshipGeometry";

const accents: Record<DimensionId, string> = {
  tendencies: "var(--color-tendency)",
  situations: "var(--color-situation)",
  emotions: "var(--color-emotion)",
};

interface RelationshipConnectionProps {
  connection: ConnectionGeometry;
  selected: DiagramSelection;
  entered: boolean;
  looping: boolean;
  reducedMotion: boolean;
  order: number;
}

export function RelationshipConnection({
  connection,
  selected,
  entered,
  looping,
  reducedMotion,
  order,
}: RelationshipConnectionProps) {
  const progress = useRef(0);
  const x = useMotionValue(connection.start.x);
  const y = useMotionValue(connection.start.y);
  const highlighted =
    selected === "coherence" ||
    connection.from === selected ||
    connection.to === selected;

  useEffect(() => {
    if (!looping || reducedMotion) return;

    let frame = 0;
    let previousTime = performance.now();
    const advance = (time: number) => {
      progress.current = (progress.current + (time - previousTime) / 7200) % 1;
      previousTime = time;
      const point = pointOnConnection(connection, progress.current);
      x.set(point.x);
      y.set(point.y);
      frame = window.requestAnimationFrame(advance);
    };

    frame = window.requestAnimationFrame(advance);
    return () => window.cancelAnimationFrame(frame);
  }, [connection, looping, reducedMotion, x, y]);

  return (
    <>
      <motion.path
        animate={
          entered
            ? { pathLength: 1, opacity: highlighted ? 0.9 : 0.14 }
            : { pathLength: 0, opacity: 0 }
        }
        d={connectionPath(connection)}
        fill="none"
        initial={reducedMotion ? false : { pathLength: 0, opacity: 0 }}
        stroke={accents[connection.from]}
        strokeLinecap="round"
        strokeWidth={connection.emphasized ? 3.5 : 2.5}
        markerEnd={`url(#arrow-${connection.id})`}
        transition={{
          delay: entered ? order * 0.08 : 0,
          duration: 0.75,
          opacity: { duration: 0.2 },
        }}
      />
      {!reducedMotion && (
        <motion.circle
          cx={x}
          cy={y}
          fill={accents[connection.from]}
          opacity={looping ? (highlighted ? 0.95 : 0.14) : 0}
          r="8"
        />
      )}
    </>
  );
}
