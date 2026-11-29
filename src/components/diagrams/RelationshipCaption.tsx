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

export function RelationshipCaption({
  selected,
  caption,
  reducedMotion,
}: RelationshipCaptionProps) {
  return (
    <div
      aria-atomic="true"
      aria-live="polite"
      className="relative min-h-64 rounded-xl border border-charcoal/15 bg-ivory p-5 sm:min-h-32 sm:p-6"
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
