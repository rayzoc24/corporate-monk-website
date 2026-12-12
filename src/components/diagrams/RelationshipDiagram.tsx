import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { homeContent } from "../../data/content";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { RelationshipCaption } from "./RelationshipCaption";
import { RelationshipConnection } from "./RelationshipConnection";
import {
  connectionGeometry,
  diagramViewBox,
  type DiagramSelection,
  type DimensionId,
  type Point,
  nodePositions,
} from "./relationshipGeometry";
import { RelationshipNode } from "./RelationshipNode";

const nodeLabels = {
  tendencies: "Tendencies",
  situations: "Situations",
  emotions: "Emotions",
  coherence: "Coherence",
} as const;

const nodeAccentDots: Record<DiagramSelection, string> = {
  tendencies: "bg-tendency",
  situations: "bg-situation",
  emotions: "bg-emotion",
  coherence: "bg-charcoal",
};

const nodes: { id: DiagramSelection; position: Point }[] = [
  { id: "tendencies", position: nodePositions.tendencies },
  { id: "situations", position: nodePositions.situations },
  { id: "emotions", position: nodePositions.emotions },
  { id: "coherence", position: nodePositions.coherence },
];
const markerAccents: Record<DimensionId, string> = {
  tendencies: "var(--color-tendency)",
  situations: "var(--color-situation)",
  emotions: "var(--color-emotion)",
};

export function RelationshipDiagram() {
  const svgRef = useRef<SVGSVGElement>(null);
  const enteredView = useInView(svgRef, { once: true, amount: 0.18 });
  const visible = useInView(svgRef, { amount: 0.12 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selected, setSelected] = useState<DiagramSelection>("coherence");
  const [linesDrawn, setLinesDrawn] = useState(false);
  const captions = homeContent.relationshipDiagram.descriptions;

  useEffect(() => {
    if (!enteredView || prefersReducedMotion) return;
    const timer = window.setTimeout(() => setLinesDrawn(true), 1900);
    return () => window.clearTimeout(timer);
  }, [enteredView, prefersReducedMotion]);

  const caption = {
    title: nodeLabels[selected],
    text: captions[selected],
  };

  return (
    <Section aria-labelledby="relationship-heading">
      <Container>
        <h2
          className="font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl"
          id="relationship-heading"
        >
          {homeContent.relationshipDiagram.title}
        </h2>
        <p className="mt-2 text-base leading-relaxed text-muted">
          {homeContent.relationshipDiagram.supportingLine}
        </p>
        <div className="mx-auto mt-6 w-full max-w-[900px]">
          <svg
            aria-describedby="relationship-description"
            aria-labelledby="relationship-heading"
            className="block h-auto w-full overflow-visible"
            ref={svgRef}
            role="group"
            viewBox={diagramViewBox}
          >
            <defs>
              {connectionGeometry.map((connection) => (
                <marker
                  id={`arrow-${connection.id}`}
                  key={connection.id}
                  markerHeight="12"
                  markerUnits="userSpaceOnUse"
                  markerWidth="12"
                  orient="auto"
                  refX="10"
                  refY="6"
                  viewBox="0 0 12 12"
                >
                  <path
                    d="M 0 1 L 10 6 L 0 11 Z"
                    fill={markerAccents[connection.from]}
                    opacity={
                      !enteredView
                        ? 0
                        : selected === "coherence" ||
                            connection.from === selected ||
                            connection.to === selected
                          ? 0.9
                          : 0.14
                    }
                  />
                </marker>
              ))}
            </defs>
            {connectionGeometry.map((connection, index) => (
              <RelationshipConnection
                connection={connection}
                entered={prefersReducedMotion || enteredView}
                key={connection.id}
                looping={visible && linesDrawn && !prefersReducedMotion}
                order={index}
                reducedMotion={prefersReducedMotion}
                selected={selected}
              />
            ))}
            {nodes.map(({ id, position }, index) => {
              return (
                <RelationshipNode
                  entered={prefersReducedMotion || enteredView}
                  id={id}
                  key={id}
                  label={nodeLabels[id]}
                  onSelect={setSelected}
                  order={index}
                  selected={selected}
                  x={position.x}
                  y={position.y}
                />
              );
            })}
          </svg>
          <div className="sr-only" id="relationship-description">
            {homeContent.relationshipDiagram.relationships.join(" ")}
          </div>
          <div
            aria-label="Select a dimension to inspect"
            className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4"
            role="group"
          >
            {(["coherence", "tendencies", "situations", "emotions"] as const).map((id) => {
              const active = selected === id;
              return (
                <button
                  aria-pressed={active}
                  className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-3 py-2 font-body text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal ${
                    active
                      ? "border-charcoal bg-charcoal/8 text-charcoal"
                      : "border-charcoal/20 bg-ivory text-muted hover:border-charcoal/45 hover:text-charcoal"
                  }`}
                  key={id}
                  onClick={() => setSelected(id)}
                  type="button"
                >
                  <span
                    aria-hidden="true"
                    className={`h-2 w-2 shrink-0 rounded-full ${nodeAccentDots[id]}`}
                  />
                  <span>{nodeLabels[id]}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-3">
            <RelationshipCaption
              caption={caption}
              reducedMotion={prefersReducedMotion}
              selected={selected}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
