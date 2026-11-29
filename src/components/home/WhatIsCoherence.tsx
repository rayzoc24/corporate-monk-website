import { homeContent } from "../../data/content";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { Reveal } from "../ui/Reveal";

export function WhatIsCoherence() {
  const { coherence } = homeContent;

  return (
    <Section className="border-y border-charcoal/10" id="what-is-coherence">
      <Container>
        <Reveal className="max-w-3xl">
          <h2 className="font-heading text-2xl font-semibold leading-tight tracking-tight text-charcoal sm:text-3xl">
            {coherence.title}
          </h2>
          <div className="mt-6 space-y-3 font-body text-base leading-7 text-muted sm:text-lg sm:leading-8">
            {coherence.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
