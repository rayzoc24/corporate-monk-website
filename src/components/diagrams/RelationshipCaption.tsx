import { motion } from "framer-motion";
import type { DiagramSelection } from "./relationshipGeometry";

interface Caption {
  title: string;
  text: string;
}

interface RelationshipCaptionProps {
  selected: DiagramSelection;
  caption: Caption;
  reducedMotion: boolean;
}

const captionBorderAccents: Record<DiagramSelection, string> = {
  tendencies: "border-l-tendency",
  situations: "border-l-situation",
  emotions: "border-l-emotion",
  coherence: "border-l-charcoal",
};

export function RelationshipCaption({
  selected,
  caption,
  reducedMotion,
}: RelationshipCaptionProps) {
  return (
    <div
      aria-atomic="true"
      aria-live="polite"
      className={`relative min-h-40 rounded-xl border border-l-4 border-charcoal/15 bg-ivory p-5 transition-colors sm:min-h-32 sm:p-6 ${captionBorderAccents[selected]}`}
      role="status"
    >
      <motion.div
        animate={{ opacity: 1 }}
        initial={reducedMotion ? false : { opacity: 0 }}
        key={selected}
        transition={{ duration: 0.22 }}
      >
        <h3 className="font-heading text-lg font-semibold text-charcoal">{caption.title}</h3>
        <p className="mt-2 max-w-3xl text-base leading-relaxed text-charcoal">{caption.text}</p>
      </motion.div>
    </div>
  );
}
