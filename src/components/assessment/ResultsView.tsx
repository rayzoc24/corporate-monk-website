import { useEffect, useRef, useState } from "react";
import { assessmentContent } from "../../data/content";
import type { Question, Section } from "../../types/question";
import type { ImageRoundResult } from "./ImageRound";

interface ResultsViewProps {
  questions: Question[];
  answers: Record<string, string | number>;
  imageResults: Record<string, ImageRoundResult>;
  onRestart: () => void;
}

const sectionOrder: Section[] = [
  "tendencies",
  "situations",
  "emotions",
  "organisation",
  "reflection",
];

function formatAnswer(
  question: Question,
  raw: string | number | undefined,
  skippedLabel: string,
): string {
  if (raw === undefined) return skippedLabel;
  if (typeof raw === "number") {
    if (question.scaleLabels) {
      return `${raw} of 5 (${question.scaleLabels[0]} to ${question.scaleLabels[1]})`;
    }
    return String(raw);
  }
  const trimmed = raw.trim();
  return trimmed.length > 0 ? raw : skippedLabel;
}

function formatImageResult(
  question: Question,
  result: ImageRoundResult | undefined,
): string {
  const { results } = assessmentContent.demo;
  if (!result || result.chosenId === null) {
    return result && !result.usedTimer ? results.choseWithoutTimer : results.noChoiceInTime;
  }

  const chosenImage = question.images?.find((img) => img.id === result.chosenId);
  const caption = chosenImage ? chosenImage.caption : result.chosenId;

  if (!result.usedTimer) {
    return `${results.youChosePrefix} ${caption} (${results.choseWithoutTimer})`;
  }
  return `${results.youChosePrefix} ${caption}`;
}

function buildPlainTextSummary(
  questions: Question[],
  answers: Record<string, string | number>,
  imageResults: Record<string, ImageRoundResult>,
): string {
  const { results, sectionLabels } = assessmentContent.demo;
  const lines: string[] = [results.heading, results.note, ""];

  for (const section of sectionOrder) {
    const sectionQuestions = questions.filter((q) => q.section === section);
    if (sectionQuestions.length === 0) continue;

    lines.push(sectionLabels[section]);

    if (section === "organisation") {
      const q09 = sectionQuestions.find((q) => q.id === "q09");
      const q10 = sectionQuestions.find((q) => q.id === "q10");
      if (q09) {
        lines.push(
          `- ${results.whyICameLabel}: ${formatAnswer(q09, answers[q09.id], results.skippedLabel)}`,
        );
      }
      if (q10) {
        lines.push(
          `- ${results.howMatchesNowLabel}: ${formatAnswer(q10, answers[q10.id], results.skippedLabel)}`,
        );
      }
      for (const extra of sectionQuestions.filter((q) => q.id !== "q09" && q.id !== "q10")) {
        lines.push(
          `- ${extra.text}: ${formatAnswer(extra, answers[extra.id], results.skippedLabel)}`,
        );
      }
    } else {
      for (const question of sectionQuestions) {
        if (question.type === "image") {
          lines.push(
            `- ${results.timedChoiceLabel}: ${formatImageResult(question, imageResults[question.id])}`,
          );
          lines.push(`  ${results.timedChoiceNote}`);
        } else {
          lines.push(
            `- ${question.text}: ${formatAnswer(question, answers[question.id], results.skippedLabel)}`,
          );
        }
      }
    }
    lines.push("");
  }

  return lines.join("\n").trim();
}

export function ResultsView({
  questions,
  answers,
  imageResults,
  onRestart,
}: ResultsViewProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "error">("idle");
  const { results, sectionLabels } = assessmentContent.demo;

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  async function handleCopy() {
    const text = buildPlainTextSummary(questions, answers, imageResults);
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        setCopyStatus("copied");
        return;
      }
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const succeeded = document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopyStatus(succeeded ? "copied" : "error");
    } catch {
      setCopyStatus("error");
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h3
          className="font-heading text-2xl font-semibold tracking-tight text-charcoal focus:outline-none sm:text-3xl"
          ref={headingRef}
          tabIndex={-1}
        >
          {results.heading}
        </h3>
        <p className="mt-3 border-l-2 border-charcoal/30 pl-4 font-body text-base leading-7 text-charcoal">
          {results.note}
        </p>
      </div>

      <div className="space-y-5">
        {sectionOrder.map((section) => {
          const sectionQuestions = questions.filter((q) => q.section === section);
          if (sectionQuestions.length === 0) return null;

          if (section === "organisation") {
            const q09 = sectionQuestions.find((q) => q.id === "q09");
            const q10 = sectionQuestions.find((q) => q.id === "q10");
            const extraQuestions = sectionQuestions.filter(
              (q) => q.id !== "q09" && q.id !== "q10",
            );

            return (
              <section
                aria-labelledby={`results-section-${section}`}
                className="rounded-lg border border-charcoal/15 bg-ivory p-4 sm:p-5"
                key={section}
              >
                <h4
                  className="font-heading text-lg font-semibold text-charcoal"
                  id={`results-section-${section}`}
                >
                  {sectionLabels[section]}
                </h4>
                <div className="mt-3 grid gap-3 sm:grid-cols-2">
                  {q09 && (
                    <p className="font-body text-sm leading-6 text-charcoal sm:text-base">
                      <span className="font-medium">{results.whyICameLabel}:</span>{" "}
                      {formatAnswer(q09, answers[q09.id], results.skippedLabel)}
                    </p>
                  )}
                  {q10 && (
                    <p className="font-body text-sm leading-6 text-charcoal sm:text-base">
                      <span className="font-medium">{results.howMatchesNowLabel}:</span>{" "}
                      {formatAnswer(q10, answers[q10.id], results.skippedLabel)}
                    </p>
                  )}
                </div>
                {extraQuestions.length > 0 && (
                  <dl className="mt-4 space-y-3 border-t border-charcoal/10 pt-3">
                    {extraQuestions.map((question) => (
                      <div key={question.id}>
                        <dt className="font-body text-sm text-muted">{question.text}</dt>
                        <dd className="mt-1 font-body text-base text-charcoal">
                          {formatAnswer(question, answers[question.id], results.skippedLabel)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                )}
              </section>
            );
          }

          return (
            <section
              aria-labelledby={`results-section-${section}`}
              className="rounded-lg border border-charcoal/15 bg-ivory p-4 sm:p-5"
              key={section}
            >
              <h4
                className="font-heading text-lg font-semibold text-charcoal"
                id={`results-section-${section}`}
              >
                {sectionLabels[section]}
              </h4>
              <dl className="mt-3 space-y-4">
                {sectionQuestions.map((question) => {
                  if (question.type === "image") {
                    return (
                      <div
                        className="border-t border-charcoal/10 pt-3 first:border-t-0 first:pt-0"
                        key={question.id}
                      >
                        <dt className="font-body text-sm leading-6 text-muted">
                          {results.timedChoiceLabel}
                        </dt>
                        <dd className="mt-1 font-body text-base leading-7 text-charcoal">
                          {formatImageResult(question, imageResults[question.id])}
                        </dd>
                        <p className="mt-1 font-body text-sm leading-6 text-muted">
                          {results.timedChoiceNote}
                        </p>
                      </div>
                    );
                  }

                  const answerText = formatAnswer(
                    question,
                    answers[question.id],
                    results.skippedLabel,
                  );
                  const isSkipped = answerText === results.skippedLabel;

                  return (
                    <div
                      className="border-t border-charcoal/10 pt-3 first:border-t-0 first:pt-0"
                      key={question.id}
                    >
                      <dt className="font-body text-sm leading-6 text-muted">{question.text}</dt>
                      <dd
                        className={`mt-1 whitespace-pre-wrap break-words font-body text-base leading-7 ${
                          isSkipped ? "italic text-muted" : "text-charcoal"
                        }`}
                      >
                        {answerText}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </section>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-charcoal/10 pt-5">
        <button
          className="inline-flex min-h-11 items-center justify-center rounded-md bg-charcoal px-5 font-body text-sm font-medium text-ivory transition-colors hover:bg-charcoal/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
          onClick={handleCopy}
          type="button"
        >
          {copyStatus === "copied" ? results.copiedCta : results.copyCta}
        </button>
        <button
          className="inline-flex min-h-11 items-center justify-center rounded-md border border-charcoal/30 bg-ivory px-5 font-body text-sm font-medium text-charcoal transition-colors hover:border-charcoal/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
          onClick={onRestart}
          type="button"
        >
          {results.restartCta}
        </button>
        <span aria-live="polite" className="font-body text-sm text-muted" role="status">
          {copyStatus === "copied"
            ? results.copiedCta
            : copyStatus === "error"
              ? results.copyFailedNote
              : ""}
        </span>
      </div>
    </div>
  );
}
