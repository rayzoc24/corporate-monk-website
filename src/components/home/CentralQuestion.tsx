import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { homeContent } from "../../data/content";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { PaperPatch } from "../ui/PaperPatch";
import { Reveal } from "../ui/Reveal";

export function CentralQuestion() {
  const { centralQuestion } = homeContent;

  return (
    <Section className="border-t border-charcoal/10">
      <Container className="relative isolate">
        <PaperPatch
          className="absolute left-[-2rem] top-1/2 z-0 hidden h-[calc(100%+2rem)] w-[min(48rem,80%)] -translate-y-1/2 md:block"
          variant="central"
        />
        <Reveal className="relative z-10 max-w-3xl">
          <h2 className="font-heading text-3xl font-semibold leading-tight tracking-tight text-charcoal sm:text-4xl">
            {centralQuestion.title}
          </h2>
          <div className="mt-5 space-y-3 font-body text-base leading-7 text-charcoal sm:text-lg sm:leading-8">
            {centralQuestion.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Link
            className="group mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-charcoal px-5 font-body text-sm font-medium text-ivory transition-all hover:bg-charcoal/90 active:scale-[0.99] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal motion-reduce:transition-none"
            to="/applications"
          >
            <span>{centralQuestion.cta}</span>
            <ArrowRight
              aria-hidden="true"
              className="transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
              size={16}
            />
          </Link>
        </Reveal>
      </Container>
    </Section>
  );
}
