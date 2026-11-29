import { motion } from "framer-motion";
import type { KeyboardEvent } from "react";
import {
  nodeRadius,
  type DiagramSelection,
  type DimensionId,
} from "./relationshipGeometry";

const accents: Record<DimensionId, string> = {
  tendencies: "var(--color-tendency)",
  situations: "var(--color-situation)",
  emotions: "var(--color-emotion)",
};

interface RelationshipNodeProps {
  id: DiagramSelection;
  label: string;
  x: number;
  y: number;
  selected: DiagramSelection;
  entered: boolean;
  order: number;
  onSelect: (id: DiagramSelection) => void;
}

export function RelationshipNode({
  id,
  label,
  x,
  y,
  selected,
  entered,
  order,
  onSelect,
}: RelationshipNodeProps) {
  const isCenter = id === "coherence";
  const isSelected = selected === id;
  const opacity = selected === "coherence" ? 1 : isSelected ? 1 : 0.5;
  const accent = isCenter ? "var(--color-charcoal)" : accents[id];
  const radius = nodeRadius;
  const labelFontSize = radius * 0.35;
  const activate = () => onSelect(id);
  const handleKeyDown = (event: KeyboardEvent<SVGGElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activate();
    }
  };

  return (
    <motion.g
      animate={entered ? { scale: 1, opacity: 1 } : { scale: 0.88, opacity: 0 }}
      aria-label={label}
      aria-pressed={isSelected}
      className="group focus:outline-none"
      initial={false}
      onClick={activate}
      onKeyDown={handleKeyDown}
      role="button"
      style={{ originX: x, originY: y, cursor: "pointer" }}
      tabIndex={0}
      transition={{ delay: entered ? 0.82 + order * 0.1 : 0, duration: 0.45 }}
    >
      <g style={{ opacity }}>
        <circle
          className="opacity-0 group-focus-visible:opacity-100"
          cx={x}
          cy={y}
          fill="none"
          r={radius + 6}
          stroke="var(--color-charcoal)"
          strokeDasharray="8 7"
          strokeWidth="4"
        />
        {isCenter ? (
          <>
            <circle
              cx={x}
              cy={y}
              fill="var(--color-paper)"
              r={radius - 6}
              stroke="var(--color-charcoal)"
              strokeWidth="2"
            />
            <circle
              cx={x}
              cy={y}
              fill="none"
              r={radius}
              stroke="var(--color-charcoal)"
              strokeWidth={isSelected ? 2 : 1}
            />
          </>
        ) : (
          <circle
            cx={x}
            cy={y}
            fill={accent}
            fillOpacity="0.2"
            r={radius}
            stroke={accent}
            strokeWidth={isSelected ? 4 : 2}
          />
        )}
      </g>
      <text
        dominantBaseline="middle"
        fill="var(--color-charcoal)"
        fontFamily="var(--font-body)"
        fontSize={labelFontSize}
        fontWeight="500"
        lengthAdjust="spacingAndGlyphs"
        textLength={radius * 1.82}
        textAnchor="middle"
        x={x}
        y={y}
      >
        {label}
      </text>
    </motion.g>
  );
}
