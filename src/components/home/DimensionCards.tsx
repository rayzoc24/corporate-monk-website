import { homeContent } from "../../data/content";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { PaperPatch } from "../ui/PaperPatch";
import { Reveal } from "../ui/Reveal";
import { DimensionCard } from "./DimensionCard";

export function DimensionCards() {
  return (
    <Section aria-labelledby="dimensions-heading" className="relative isolate overflow-hidden">
      <PaperPatch className="absolute inset-0 z-0 h-full w-full" variant="band" />
      <div className="relative z-10">
        <Container>
          <Reveal>
            <h2
              className="font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl"
              id="dimensions-heading"
            >
              {homeContent.dimensionsTitle}
            </h2>
          </Reveal>
          <div className="mt-8 grid min-w-0 grid-cols-1 gap-5 md:grid-cols-3 md:gap-4 lg:gap-6">
            {homeContent.dimensions.map((dimension) => (
              <DimensionCard dimension={dimension} key={dimension.id} />
            ))}
          </div>
        </Container>
      </div>
    </Section>
  );
}
