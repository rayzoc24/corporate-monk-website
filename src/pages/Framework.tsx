import { Link } from "react-router-dom";
import { FrameworkDiagram } from "../components/diagrams/FrameworkDiagram";
import { Container } from "../components/layout/Container";
import { Section } from "../components/layout/Section";
import { Reveal } from "../components/ui/Reveal";
import { frameworkContent } from "../data/content";
import { usePageMetadata } from "../hooks/usePageMetadata";

export function Framework() {
  usePageMetadata(frameworkContent.pageTitle, frameworkContent.metaDescription);

  return (
    <>
      <Section className="!pb-6 sm:!pb-8">
        <Container>
          <Reveal>
            <h1 className="font-heading text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
              {frameworkContent.heading}
            </h1>
            <p className="mt-5 max-w-3xl font-body text-lg leading-8 text-muted">
              {frameworkContent.intro}
            </p>
          </Reveal>
        </Container>
      </Section>

      <FrameworkDiagram />

      <Section className="!pt-4 sm:!pt-8">
        <Container>
          <Reveal>
            <h2 className="font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
              {frameworkContent.statesTitle}
            </h2>
            <p className="mt-4 max-w-4xl border-l-4 border-charcoal px-4 py-3 font-body text-base font-medium leading-7 text-charcoal">
              {frameworkContent.statesNote}
            </p>
          </Reveal>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {frameworkContent.states.map((state) => (
              <Reveal key={state.title}>
                <article className="h-full rounded-lg border border-charcoal/25 p-5 transition-colors hover:border-charcoal/55 sm:p-6">
                  <h3 className="font-heading text-xl font-semibold text-charcoal">
                    {state.title}
                  </h3>
                  <p className="mt-3 font-body leading-7 text-charcoal">{state.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section className="!pt-4 sm:!pt-8">
        <Container>
          <Link
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-charcoal px-5 font-body text-sm font-medium text-ivory transition-colors hover:bg-charcoal/90 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal motion-reduce:transition-none"
            to="/applications"
          >
            {frameworkContent.cta}
          </Link>
        </Container>
      </Section>
    </>
  );
}
