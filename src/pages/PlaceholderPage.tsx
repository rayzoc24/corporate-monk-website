import { Container } from "../components/layout/Container";
import { Section } from "../components/layout/Section";
import { usePageMetadata } from "../hooks/usePageMetadata";

interface PlaceholderPageProps {
  title: string;
}

const description = "This page is a placeholder. Content is under development.";

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  usePageMetadata(title, description);

  return (
    <Section className="min-h-[65vh]">
      <Container>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl font-body leading-7 text-muted">
          This page is a placeholder for a later build step.
        </p>
      </Container>
    </Section>
  );
}
