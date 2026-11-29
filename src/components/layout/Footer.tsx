import { Link } from "react-router-dom";
import { siteName } from "../../data/site";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-charcoal/10 py-8">
      <Container className="flex flex-col gap-3 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p className="font-heading font-medium text-charcoal">{siteName}</p>
        <p>Framework and assessment are under development.</p>
        <Link
          className="w-fit underline underline-offset-4 hover:text-charcoal focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal"
          to="/contact"
        >
          Contact
        </Link>
      </Container>
    </footer>
  );
}
