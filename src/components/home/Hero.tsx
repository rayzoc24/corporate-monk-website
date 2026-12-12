import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { homeContent } from "../../data/content";
import { PaperPatch } from "../ui/PaperPatch";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";

export function Hero() {
  const shouldReduceMotion = usePrefersReducedMotion();
  const { hero } = homeContent;

  return (
    <Section className="!pt-8 sm:!pt-12 lg:!pt-16">
      <Container className="relative isolate">
        <PaperPatch
          className="absolute right-[-8%] top-[61%] z-0 h-[38%] w-[100%] md:right-[-8%] md:top-[2%] md:h-[96%] md:w-[64%]"
          variant="hero"
        />
        <motion.div
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 grid items-center gap-8 md:grid-cols-[0.95fr_1.05fr] md:gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.65, ease: "easeOut" }}
        >
          <div className="min-w-0 max-w-xl">
            <h1 className="font-heading text-4xl font-semibold leading-tight tracking-tight text-charcoal sm:text-5xl lg:text-6xl">
              {hero.title}
            </h1>
            <p className="mt-6 max-w-lg font-body text-base leading-7 text-muted sm:text-lg sm:leading-8">
              {hero.description}
            </p>
            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
              <Link
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-charcoal px-5 font-body text-sm font-medium text-ivory transition-all hover:bg-charcoal/90 active:scale-[0.99] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal motion-reduce:transition-none"
                to="/framework"
              >
                <span>{hero.primaryCta}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                  size={16}
                />
              </Link>
              <a
                className="inline-flex min-h-12 items-center font-body text-sm font-medium text-charcoal underline decoration-charcoal/30 underline-offset-4 transition-colors hover:decoration-charcoal focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal"
                href="#what-is-coherence"
              >
                {hero.secondaryCta}
              </a>
            </div>
          </div>
          <div className="relative z-10 min-w-0">
            <img
              alt={hero.imageAlt}
              className="mx-auto block h-auto w-full max-w-[46rem] [mask-image:radial-gradient(ellipse_at_center,#000_78%,transparent_100%)] lg:ml-[-7%] lg:w-[110%] lg:max-w-none"
              fetchPriority="high"
              height={900}
              loading="eager"
              src={hero.image}
              width={1600}
            />
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
