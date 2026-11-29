import { Link } from "react-router-dom";
import { Container } from "../components/layout/Container";
import { Section } from "../components/layout/Section";
import { PaperPatch } from "../components/ui/PaperPatch";
import { Reveal } from "../components/ui/Reveal";
import { philosophyContent } from "../data/content";
import { usePageMetadata } from "../hooks/usePageMetadata";

const modelAccentClasses = {
  tendency: "border-tendency bg-tendency/15 text-charcoal",
  situation: "border-situation bg-situation/15 text-charcoal",
  emotion: "border-emotion bg-emotion/15 text-charcoal",
  outline: "border-charcoal bg-ivory text-charcoal",
} as const;

export function Philosophy() {
  usePageMetadata(philosophyContent.pageTitle, philosophyContent.metaDescription);

  return (
    <>
      <Section className="!pb-6 sm:!pb-8">
        <Container>
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
            {philosophyContent.pageTitle}
          </h1>
          <p className="mt-5 max-w-3xl font-body text-lg leading-8 text-muted">
            {philosophyContent.intro}
          </p>
        </Container>
      </Section>

      {philosophyContent.sections.map((item) => (
        <Section className="!py-6 sm:!py-8" key={item.number}>
          <Container>
            <Reveal>
              <p className="font-body text-sm font-medium tracking-wide text-muted">
                {item.number}
              </p>
              <h2 className="mt-2 max-w-3xl font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
                {item.title}
              </h2>
              <p className="mt-4 max-w-3xl font-body text-base leading-7 text-charcoal sm:text-lg sm:leading-8">
                {item.text}
              </p>
            </Reveal>
          </Container>
        </Section>
      ))}

      <Section className="!py-8 sm:!py-12">
        <Container>
          <div
            aria-label={philosophyContent.model.ariaLabel}
            className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-2"
            role="group"
          >
            {philosophyContent.model.items.map((item, index) => (
              <div className="flex min-w-0 flex-col items-center gap-3 sm:flex-row" key={item.label}>
                {index > 0 && (
                  <span aria-hidden="true" className="font-heading text-2xl text-charcoal">
                    {index < 3 ? "+" : "→"}
                  </span>
                )}
                <span
                  className={`inline-flex min-h-12 w-full items-center justify-center rounded-full border-2 px-4 py-2 text-center font-body text-sm font-medium sm:w-auto sm:whitespace-nowrap ${modelAccentClasses[item.accent]}`}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-muted">{philosophyContent.model.note}</p>
          <p className="mt-3 max-w-3xl text-base leading-7 text-charcoal">
            {philosophyContent.model.text}
          </p>
        </Container>
      </Section>

      <Section className="!py-8 sm:!py-12">
        <Container>
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
            {philosophyContent.karma.title}
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-7 text-charcoal sm:text-lg sm:leading-8">
            {philosophyContent.karma.paragraph}
          </p>

          <div className="relative isolate mt-8 grid items-center gap-6 overflow-hidden rounded-xl sm:mt-10 sm:gap-10 md:grid-cols-2">
            <PaperPatch
              className="absolute -right-[6%] top-[15%] z-0 h-[70%] w-[65%] md:right-[2%] md:top-[5%] md:h-[90%] md:w-[48%]"
              variant="central"
            />
            <img
              alt={philosophyContent.book.imageAlt}
              className="relative z-10 mx-auto block h-auto w-full max-w-[280px] md:order-2 md:max-w-none"
              height={1000}
              loading="lazy"
              src={philosophyContent.book.image}
              width={1000}
            />
            <div className="relative z-10 md:order-1">
              <span className="inline-flex min-h-8 items-center rounded-full border border-charcoal/25 px-3 py-1 font-body text-xs font-medium text-muted">
                {philosophyContent.book.badge}
              </span>
              <h3 className="mt-4 font-quote text-3xl leading-tight text-charcoal sm:text-4xl">
                {philosophyContent.book.title}
              </h3>
              <p className="mt-4 max-w-xl text-base leading-7 text-charcoal">
                {philosophyContent.book.text}
              </p>
              <p className="mt-3 font-body text-sm text-muted">
                {philosophyContent.book.publication}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <Section className="!pt-6 sm:!pt-8">
        <Container>
          <Link
            className="inline-flex min-h-12 items-center justify-center rounded-md bg-charcoal px-5 font-body text-sm font-medium text-ivory transition-colors hover:bg-charcoal/90 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-charcoal motion-reduce:transition-none"
            to="/framework"
          >
            {philosophyContent.cta}
          </Link>
        </Container>
      </Section>
    </>
  );
}
