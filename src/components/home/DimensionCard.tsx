import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { CSSProperties } from "react";
import { homeContent, type Dimension } from "../../data/content";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

interface DimensionCardProps {
  dimension: Dimension;
}

const accentValues = {
  tendency: "var(--color-tendency)",
  situation: "var(--color-situation)",
  emotion: "var(--color-emotion)",
} as const;

const dotClasses = {
  tendency: "bg-tendency",
  situation: "bg-situation",
  emotion: "bg-emotion",
} as const;

export function DimensionCard({ dimension }: DimensionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldReduceMotion = usePrefersReducedMotion();
  const panelId = `dimension-examples-${dimension.id}`;
  const cardStyle = {
    "--dimension-accent": accentValues[dimension.accent],
  } as CSSProperties & { "--dimension-accent": string };

  return (
    <article
      className={`dimension-card flex min-w-0 flex-col overflow-hidden rounded-lg border bg-ivory ${
        isExpanded ? "border-charcoal/35 shadow-[0_10px_28px_-14px_rgba(36,36,36,0.14)]" : "border-charcoal/10"
      }`}
      style={cardStyle}
    >
      <div className="mx-4 mt-4 overflow-hidden rounded-lg bg-paper">
        <img
          alt={dimension.imageAlt}
          className="mx-auto h-48 w-full rounded-lg object-contain p-5 mix-blend-multiply sm:h-52"
          height={dimension.imageHeight}
          loading="lazy"
          src={dimension.image}
          width={dimension.imageWidth}
        />
      </div>
      <div className="flex flex-1 flex-col px-5 pb-5 pt-3 sm:px-6 sm:pb-6">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className={`h-2.5 w-2.5 shrink-0 rounded-full ${dotClasses[dimension.accent]}`}
          />
          <h3 className="font-heading text-xl font-semibold text-charcoal">
            {dimension.title}
          </h3>
        </div>
        <p className="mt-1.5 font-body text-base font-medium text-charcoal">
          {dimension.tagline}
        </p>
        <p className="mt-3 flex-1 font-body text-sm leading-6 text-muted">
          {dimension.description}
        </p>
        <button
          aria-controls={panelId}
          aria-expanded={isExpanded}
          className="mt-5 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-sm font-body text-sm font-medium text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors hover:decoration-charcoal focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal"
          onClick={() => setIsExpanded((expanded) => !expanded)}
          type="button"
        >
          <span>
            {isExpanded
              ? homeContent.dimensionCard.hideExamples
              : homeContent.dimensionCard.showExamples}
          </span>
          <ChevronDown
            aria-hidden="true"
            className={`transition-transform duration-200 motion-reduce:transition-none ${
              isExpanded ? "rotate-180" : ""
            }`}
            size={16}
          />
        </button>
        <motion.div
          animate={isExpanded ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
          aria-hidden={!isExpanded}
          className="overflow-hidden"
          id={panelId}
          initial={false}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.25,
            ease: "easeInOut",
          }}
        >
          <ul
            aria-label={`${dimension.title} examples`}
            className="flex flex-wrap gap-2 border-t border-charcoal/10 pt-4"
          >
            {dimension.examples.map((example) => (
              <li
                className="rounded-full border border-charcoal/15 bg-paper/45 px-3 py-1.5 font-body text-xs leading-5 text-charcoal"
                key={example}
              >
                {example}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </article>
  );
}
