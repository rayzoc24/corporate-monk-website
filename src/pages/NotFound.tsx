import { Link } from "react-router-dom";
import { Container } from "../components/layout/Container";
import { Section } from "../components/layout/Section";
import { usePageMetadata } from "../hooks/usePageMetadata";

export function NotFound() {
  usePageMetadata("Page not found", "The requested page could not be found.");

  return (
    <Section className="min-h-[65vh]">
      <Container>
        <h1 className="font-heading text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 font-body leading-7 text-muted">
          This page could not be found.{" "}
          <Link
            className="underline underline-offset-4 hover:text-charcoal focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal"
            to="/"
          >
            Return home
          </Link>
          .
        </p>
      </Container>
    </Section>
  );
}
