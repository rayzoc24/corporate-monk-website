import { motion, useInView } from "framer-motion";
import type { KeyboardEvent } from "react";
import { useRef, useState } from "react";
import { frameworkContent } from "../../data/content";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";

type FrameworkPartId = keyof typeof frameworkContent.components;

const componentDotClasses: Record<FrameworkPartId, string> = {
  tendencies: "bg-tendency",
  situations: "bg-situation",
  emotions: "bg-emotion",
  consciousness: "bg-charcoal",
  karma: "bg-charcoal",
};

const componentBorderClasses: Record<FrameworkPartId, string> = {
  tendencies: "border-l-tendency",
  situations: "border-l-situation",
  emotions: "border-l-emotion",
  consciousness: "border-l-charcoal",
  karma: "border-l-charcoal",
};

const intersectionDots: Record<string, readonly [string, string]> = {
  Swabhava: ["bg-tendency", "bg-emotion"],
  Prarabdha: ["bg-tendency", "bg-situation"],
  Bhoga: ["bg-situation", "bg-emotion"],
};

const dimensionParts = [
  {
    id: "tendencies",
    cx: 225,
    cy: 242,
    color: "var(--color-tendency)",
    labelX: 175,
    labelY: 202,
  },
  {
    id: "situations",
    cx: 375,
    cy: 242,
    color: "var(--color-situation)",
    labelX: 425,
    labelY: 202,
  },
  {
    id: "emotions",
    cx: 300,
    cy: 372,
    color: "var(--color-emotion)",
    labelX: 300,
    labelY: 442,
  },
] as const;

export function FrameworkDiagram() {
  const svgRef = useRef<SVGSVGElement>(null);
  const enteredView = useInView(svgRef, { once: true, amount: 0.18 });
  const prefersReducedMotion = usePrefersReducedMotion();
  const [selected, setSelected] = useState<FrameworkPartId>("karma");
  const detail = frameworkContent.components[selected];

  return (
    <Section aria-label="Interactive framework diagram">
      <Container>
        <div className="w-[calc(100%+2.5rem)] max-w-[640px] -mx-5 sm:mx-auto sm:w-full">
          <svg
            aria-describedby="framework-diagram-description"
            className="mx-auto block h-auto w-full max-w-[640px]"
            ref={svgRef}
            role="group"
            viewBox="0 0 600 560"
          >
            <title>Interactive Coherence framework diagram</title>

            <g
              aria-label={frameworkContent.componentNames.consciousness}
              aria-pressed={selected === "consciousness"}
              className="group cursor-pointer focus:outline-none"
              onClick={() => setSelected("consciousness")}
              onKeyDown={(event: KeyboardEvent<SVGGElement>) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelected("consciousness");
                }
              }}
              role="button"
              tabIndex={0}
            >
              <circle
                cx="300"
                cy="285"
                fill="none"
                pointerEvents="stroke"
                r="240"
                stroke="transparent"
                strokeWidth="76"
              />
              <motion.circle
                animate={{
                  pathLength: enteredView || prefersReducedMotion ? 1 : 0,
                  opacity:
                    enteredView || prefersReducedMotion
                      ? selected === "consciousness"
                        ? 1
                        : 0.6
                      : 0,
                  strokeWidth: selected === "consciousness" ? 3 : 1,
                }}
                cx="300"
                cy="285"
                fill="none"
                initial={false}
                r="240"
                stroke="var(--color-charcoal)"
                strokeDasharray="5 5"
                transition={{
                  delay: enteredView && !prefersReducedMotion ? 0.2 : 0,
                  duration: prefersReducedMotion ? 0 : 0.8,
                }}
              />
              <circle
                className="pointer-events-none opacity-0 group-focus-visible:opacity-100"
                cx="300"
                cy="285"
                fill="none"
                r="232"
                stroke="var(--color-charcoal)"
                strokeDasharray="3 4"
                strokeWidth="2"
              />
              <text
                dominantBaseline="middle"
                fill="var(--color-charcoal)"
                fontFamily="var(--font-body)"
                fontSize="22"
                fontWeight="500"
                textAnchor="middle"
                x="300"
                y="24"
              >
                {frameworkContent.componentNames.consciousness}
              </text>
            </g>

            {dimensionParts.map(({ id, cx, cy, color, labelX, labelY }, index) => {
              const active = selected === id;
              return (
                <g
                  aria-label={frameworkContent.componentNames[id]}
                  aria-pressed={active}
                  className="group cursor-pointer focus:outline-none"
                  key={id}
                  onClick={() => setSelected(id)}
                  onKeyDown={(event: KeyboardEvent<SVGGElement>) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelected(id);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                >
                  <motion.circle
                    animate={{
                      pathLength: enteredView || prefersReducedMotion ? 1 : 0,
                      fillOpacity: enteredView || prefersReducedMotion ? 0.38 : 0,
                      opacity:
                        enteredView || prefersReducedMotion ? (active ? 1 : 0.6) : 0,
                      strokeWidth: active ? 3 : 1,
                    }}
                    cx={cx}
                    cy={cy}
                    fill={color}
                    initial={false}
                    r="130"
                    stroke={color}
                    transition={{
                      delay: enteredView && !prefersReducedMotion ? 0.25 + index * 0.1 : 0,
                      duration: prefersReducedMotion ? 0 : 0.8,
                    }}
                  />
                  <circle
                    className="pointer-events-none opacity-0 group-focus-visible:opacity-100"
                    cx={cx}
                    cy={cy}
                    fill="none"
                    r="134"
                    stroke="var(--color-charcoal)"
                    strokeDasharray="3 4"
                    strokeWidth="2"
                  />
                  <text
                    dominantBaseline="middle"
                    fill="var(--color-charcoal)"
                    fontFamily="var(--font-body)"
                    fontSize="22"
                    fontWeight="500"
                    textAnchor="middle"
                    x={labelX}
                    y={labelY}
                  >
                    {frameworkContent.componentNames[id]}
                  </text>
                </g>
              );
            })}

            <g
              aria-label={frameworkContent.componentNames.karma}
              aria-pressed={selected === "karma"}
              className="group cursor-pointer focus:outline-none"
              onClick={() => setSelected("karma")}
              onKeyDown={(event: KeyboardEvent<SVGGElement>) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelected("karma");
                }
              }}
              role="button"
              tabIndex={0}
            >
              <circle
                cx="300"
                cy="285"
                fill="transparent"
                r="42"
              />
              <motion.circle
                animate={{
                  pathLength: enteredView || prefersReducedMotion ? 1 : 0,
                  opacity:
                    enteredView || prefersReducedMotion
                      ? selected === "karma"
                        ? 1
                        : 0.6
                      : 0,
                  strokeWidth: selected === "karma" ? 3 : 1,
                }}
                cx="300"
                cy="285"
                fill="var(--color-paper)"
                initial={false}
                r="40"
                stroke="var(--color-charcoal)"
                transition={{
                  delay: enteredView && !prefersReducedMotion ? 0.55 : 0,
                  duration: prefersReducedMotion ? 0 : 0.8,
                }}
              />
              <circle
                className="pointer-events-none opacity-0 group-focus-visible:opacity-100"
                cx="300"
                cy="285"
                fill="none"
                r="46"
                stroke="var(--color-charcoal)"
                strokeDasharray="3 4"
                strokeWidth="2"
              />
              <text
                dominantBaseline="middle"
                fill="var(--color-charcoal)"
                fontFamily="var(--font-body)"
                fontSize="22"
                fontWeight="500"
                textAnchor="middle"
                x="300"
                y="285"
              >
                {frameworkContent.componentNames.karma}
              </text>
            </g>

            {/* DRAFT: pairwise overlap labels, shown only at wider sizes. */}
            <g
              className="hidden min-[640px]:block"
              fill="var(--color-charcoal)"
              fontFamily="var(--font-body)"
              fontSize="14"
              fontWeight="500"
              pointerEvents="none"
              textAnchor="middle"
            >
              <text dominantBaseline="middle" x="300" y="208">
                {frameworkContent.intersections.overlapLabels.prarabdha}
              </text>
              <text dominantBaseline="middle" x="370" y="350">
                {frameworkContent.intersections.overlapLabels.bhoga}
              </text>
              <text dominantBaseline="middle" x="230" y="350">
                {frameworkContent.intersections.overlapLabels.swabhava}
              </text>
            </g>
          </svg>
          <p className="sr-only" id="framework-diagram-description">
            Three overlapping circles represent Tendencies, Situations and Emotions. Karma sits at their shared centre. The Consciousness ring encloses and observes the other components.
          </p>
        </div>

        <section
          aria-labelledby="framework-intersections-heading"
          className="mx-auto mt-6 max-w-4xl border-t border-charcoal/10 pt-6"
        >
          <h2
            className="font-heading text-lg font-semibold tracking-tight text-charcoal sm:text-xl"
            id="framework-intersections-heading"
          >
            {frameworkContent.intersections.title}
          </h2>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {frameworkContent.intersections.items.map((item) => {
              const dots = intersectionDots[item.term];
              return (
                <div
                  className="rounded-lg border border-charcoal/15 bg-ivory p-4 transition-colors hover:border-charcoal/35"
                  key={item.term}
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-quote text-lg font-medium text-charcoal">{item.term}</p>
                    {dots && (
                      <span aria-hidden="true" className="flex items-center gap-1">
                        <span className={`h-2 w-2 rounded-full ${dots[0]}`} />
                        <span className={`h-2 w-2 rounded-full ${dots[1]}`} />
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 font-body text-xs text-muted">{item.pair}</p>
                  <p className="mt-2 font-body text-sm leading-6 text-charcoal">{item.text}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-4 font-body text-base leading-7 text-charcoal">
            <span className="font-quote font-medium text-charcoal">
              {frameworkContent.intersections.core.term}
            </span>{" "}
            <span className="text-sm text-muted">
              ({frameworkContent.intersections.core.pair})
            </span>
            : {frameworkContent.intersections.core.text}
          </p>
          <p className="mt-3 border-l-2 border-charcoal/30 pl-4 font-body text-base leading-7 text-charcoal">
            {frameworkContent.intersections.note}
          </p>
        </section>

        <div
          aria-label="Select a framework component"
          className="mx-auto mt-7 grid w-full max-w-[640px] grid-cols-2 gap-2 sm:grid-cols-5"
          role="group"
        >
          {(Object.keys(frameworkContent.componentNames) as FrameworkPartId[]).map((id) => {
            const active = selected === id;
            return (
              <button
                aria-pressed={active}
                className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-colors last:col-span-2 sm:last:col-span-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal ${
                  active
                    ? "border-charcoal bg-charcoal/10 text-charcoal"
                    : "border-charcoal/25 bg-ivory text-muted hover:border-charcoal/55 hover:text-charcoal"
                }`}
                key={id}
                onClick={() => setSelected(id)}
                type="button"
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-full ${componentDotClasses[id]}`}
                />
                <span>{frameworkContent.componentNames[id]}</span>
              </button>
            );
          })}
        </div>

        <div
          aria-atomic="true"
          aria-live="polite"
          className={`mt-6 min-h-[340px] rounded-xl border border-l-4 border-charcoal/20 bg-ivory p-5 transition-colors md:min-h-[350px] md:p-7 ${componentBorderClasses[selected]}`}
          role="region"
          aria-labelledby="framework-detail-heading"
        >
          <motion.div
            animate={{ opacity: 1 }}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            key={selected}
            transition={{ duration: 0.2 }}
          >
            <h2
              className="font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl"
              id="framework-detail-heading"
            >
              {detail.title}
            </h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-charcoal">
              {detail.explanation}
            </p>
            <div aria-label="Examples" className="mt-4 flex flex-wrap gap-2">
              {detail.examples.map((example) => (
                <span
                  className="inline-flex min-h-10 items-center rounded-full border border-charcoal/25 px-3 py-1 text-sm text-charcoal"
                  key={example}
                >
                  {example}
                </span>
              ))}
            </div>
            <div className="mt-5">
              <h3 className="font-body text-sm font-semibold text-charcoal">Relates to</h3>
              <p className="mt-1 max-w-3xl text-sm leading-6 text-muted">{detail.relates}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {detail.related.map((relatedId) => (
                  <button
                    className="inline-flex min-h-11 items-center rounded-md border border-charcoal/30 px-4 py-2 text-sm font-medium text-charcoal transition-colors hover:bg-charcoal/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
                    key={relatedId}
                    onClick={() => setSelected(relatedId)}
                    type="button"
                  >
                    {frameworkContent.componentNames[relatedId]}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  );
}
