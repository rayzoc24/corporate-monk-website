import { useState } from "react";
import { Link } from "react-router-dom";
import { ImageRound, type ImageRoundResult } from "../components/assessment/ImageRound";
import { LeadCaptureForm } from "../components/assessment/LeadCaptureForm";
import { ProgressBar } from "../components/assessment/ProgressBar";
import { QuestionCard } from "../components/assessment/QuestionCard";
import { CoherenceReport } from "../components/assessment/CoherenceReport";
import { ReportLoadingSkeleton } from "../components/assessment/ReportLoadingSkeleton";
import { ResultsView } from "../components/assessment/ResultsView";
import { Container } from "../components/layout/Container";
import { Section } from "../components/layout/Section";
import { PaperPatch } from "../components/ui/PaperPatch";
import { Reveal } from "../components/ui/Reveal";
import { assessmentContent } from "../data/content";
import { productName } from "../data/site";
import { usePageMetadata } from "../hooks/usePageMetadata";
import { loadQuestions } from "../lib/loadQuestions";
import {
  buildAssessmentPayload,
  submitAssessmentToSheets,
  type AssessmentContact,
  type SubmissionStatus,
} from "../lib/submitAssessment";
import { fetchCoherenceReport, type ReportState } from "../lib/generateReport";
import type { Question } from "../types/question";

type DemoPhase = "intro" | "loading" | "error" | "questions" | "capture" | "results";

function findPreviousNonImageIndex(questions: Question[], fromIndex: number): number | null {
  for (let i = fromIndex - 1; i >= 0; i -= 1) {
    if (questions[i]?.type !== "image") {
      return i;
    }
  }
  return null;
}

export function Assessment() {
  usePageMetadata(assessmentContent.pageTitle, assessmentContent.metaDescription);

  const [phase, setPhase] = useState<DemoPhase>("intro");
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string | number>>({});
  const [imageResults, setImageResults] = useState<Record<string, ImageRoundResult>>({});
  const [runKey, setRunKey] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [submissionStatus, setSubmissionStatus] = useState<SubmissionStatus>("idle");
  const [reportState, setReportState] = useState<ReportState>({ status: "idle" });
  const [contact, setContact] = useState<AssessmentContact | null>(null);

  const { header, demo, tseConcept } = assessmentContent;
  const activeQuestion = questions[currentIndex];
  const previousIndex = findPreviousNonImageIndex(questions, currentIndex);

  async function startDemo() {
    setPhase("loading");
    setErrorMessage("");
    try {
      const loaded = await loadQuestions();
      setQuestions(loaded);
      setAnswers({});
      setImageResults({});
      setRunKey((prev) => prev + 1);
      setCurrentIndex(0);
      setSubmissionStatus("idle");
      setPhase("questions");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : demo.errorFallback);
      setPhase("error");
    }
  }

  function handleAnswerChange(value: string | number) {
    if (!activeQuestion) return;
    setAnswers((prev) => ({ ...prev, [activeQuestion.id]: value }));
  }

  async function handleCaptureSubmit(contact: AssessmentContact) {
    setSubmissionStatus("saving");
    setReportState({ status: "loading" });
    setContact(contact);
    setPhase("results"); // transition immediately (Req 2.2)

    const payload = buildAssessmentPayload(questions, answers, imageResults, contact);

    // Fire both in parallel (Req 2.1)
    const [sheetsStatus, report] = await Promise.all([
      submitAssessmentToSheets(questions, answers, imageResults, contact),
      fetchCoherenceReport(payload),
    ]);

    setSubmissionStatus(sheetsStatus);
    setReportState(report);
  }

  function handleAdvance() {
    if (currentIndex + 1 >= questions.length) {
      setPhase("capture");
      return;
    }
    setCurrentIndex((prev) => prev + 1);
  }

  function handleImageComplete(result: ImageRoundResult) {
    if (!activeQuestion) return;
    setImageResults((prev) => ({ ...prev, [activeQuestion.id]: result }));
    handleAdvance();
  }

  function handleBack() {
    if (previousIndex === null) return;
    setCurrentIndex(previousIndex);
  }

  function handleSkip() {
    if (!activeQuestion) return;
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[activeQuestion.id];
      return next;
    });
    handleAdvance();
  }

  function handleRestart() {
    setAnswers({});
    setImageResults({});
    setRunKey((prev) => prev + 1);
    setCurrentIndex(0);
    setSubmissionStatus("idle");
    setReportState({ status: "idle" });
    setContact(null);
    setPhase("questions");
  }

  return (
    <>
      <Section className="!pb-8 sm:!pb-10">
        <Container>
          <Reveal>
            <span className="inline-flex min-h-8 items-center rounded-full border border-charcoal/25 px-3 py-1 font-body text-xs font-medium text-muted">
              {header.badge}
            </span>
            <h1 className="mt-4 max-w-3xl font-heading text-4xl font-semibold tracking-tight text-charcoal sm:text-5xl">
              {header.heading}
            </h1>
            <p className="mt-5 max-w-3xl font-body text-lg leading-8 text-muted">
              {header.intro}
            </p>
          </Reveal>

          <div className="mt-10 max-w-4xl border-t border-charcoal/10 pt-8">
            <h2 className="font-heading text-xl font-semibold tracking-tight text-charcoal sm:text-2xl">
              {header.plannedApproachTitle}
            </h2>
            <ul className="mt-5 grid gap-5 sm:grid-cols-2">
              {header.plannedApproach.map((item) => (
                <li
                  className="rounded-lg border border-charcoal/15 bg-ivory p-5"
                  key={item.title}
                >
                  <p className="font-heading text-base font-semibold text-charcoal">
                    {item.title}
                  </p>
                  <p className="mt-2 font-body text-sm leading-6 text-muted">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      <Section
        aria-labelledby="demo-test-heading"
        className="relative isolate overflow-hidden border-y border-charcoal/10 bg-paper/45"
      >
        <PaperPatch
          className="absolute right-[-6%] top-1/2 z-0 hidden h-[85%] w-[45%] -translate-y-1/2 opacity-60 md:block"
          variant="central"
        />
        <Container className="relative z-10">
          <div className="max-w-3xl">
            <p
              className="mb-5 border-l-4 border-situation bg-ivory px-4 py-3 font-body text-sm font-medium text-charcoal sm:text-base"
              role="note"
            >
              {demo.banner}
            </p>

            <div className="rounded-xl border border-charcoal/20 bg-ivory p-5 sm:p-8">
              <h2 className="sr-only" id="demo-test-heading">
                {demo.introCard.title}
              </h2>

              {phase === "intro" && (
                <div>
                  <h3 className="font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
                    {demo.introCard.title}
                  </h3>
                  <p className="mt-3 font-body text-base leading-7 text-charcoal">
                    {demo.introCard.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {demo.introCard.facts.map((fact) => (
                      <li
                        className="rounded-full border border-charcoal/20 px-3 py-1 font-body text-xs font-medium text-charcoal"
                        key={fact}
                      >
                        {fact}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 border-l-2 border-charcoal/30 pl-4 font-body text-sm leading-6 text-muted">
                    {demo.introCard.privacyNote}
                  </p>
                  <button
                    className="mt-6 inline-flex min-h-12 items-center justify-center rounded-md bg-charcoal px-5 font-body text-sm font-medium text-ivory transition-colors hover:bg-charcoal/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
                    onClick={startDemo}
                    type="button"
                  >
                    {demo.introCard.startCta}
                  </button>
                </div>
              )}

              {phase === "loading" && (
                <p className="py-8 font-body text-base text-muted" role="status">
                  {demo.loadingText}
                </p>
              )}

              {phase === "error" && (
                <div className="space-y-4 py-4" role="alert">
                  <p className="font-body text-base text-charcoal">
                    {errorMessage || demo.errorFallback}
                  </p>
                  <button
                    className="inline-flex min-h-11 items-center justify-center rounded-md bg-charcoal px-5 font-body text-sm font-medium text-ivory transition-colors hover:bg-charcoal/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
                    onClick={startDemo}
                    type="button"
                  >
                    {demo.retryCta}
                  </button>
                </div>
              )}

              {phase === "questions" && activeQuestion && (
                <div className="space-y-6">
                  <ProgressBar
                    current={currentIndex + 1}
                    sectionLabel={demo.sectionLabels[activeQuestion.section]}
                    total={questions.length}
                  />
                  {activeQuestion.type === "image" ? (
                    <ImageRound
                      key={`${runKey}-${activeQuestion.id}`}
                      onComplete={handleImageComplete}
                      question={activeQuestion}
                    />
                  ) : (
                    <QuestionCard
                      canGoBack={previousIndex !== null}
                      isLast={currentIndex + 1 === questions.length}
                      onBack={handleBack}
                      onChange={handleAnswerChange}
                      onNext={() => handleAdvance()}
                      onSkip={handleSkip}
                      question={activeQuestion}
                      value={answers[activeQuestion.id]}
                    />
                  )}
                </div>
              )}

              {phase === "capture" && (
                <LeadCaptureForm
                  isSubmitting={submissionStatus === "saving"}
                  onSubmit={handleCaptureSubmit}
                />
              )}

              {phase === "results" && (
                <>
                  {submissionStatus === "saving" && (
                    <p className="mb-4 font-body text-xs text-muted">Saving responses...</p>
                  )}
                  {submissionStatus === "saved" && (
                    <p className="mb-4 font-body text-xs text-muted">
                      Responses recorded. Thank you for trying the demo.
                    </p>
                  )}
                  {submissionStatus === "error" && (
                    <p className="mb-4 font-body text-xs text-muted">
                      Could not save responses remotely, but your summary is shown below.
                    </p>
                  )}

                  {/* Report section */}
                  {reportState.status === "loading" && <ReportLoadingSkeleton />}
                  {reportState.status === "success" && contact && (
                    <CoherenceReport report={reportState.data} contactName={contact.name} />
                  )}
                  {reportState.status === "fallback" && (
                    <p className="font-body text-sm text-muted">
                      A personalised reflection is not available right now.
                    </p>
                  )}

                  {/* Raw answers — always visible */}
                  {reportState.status === "success" ? (
                    <details>
                      <summary className="cursor-pointer font-body text-sm text-muted mb-4">
                        Your responses
                      </summary>
                      <ResultsView
                        answers={answers}
                        imageResults={imageResults}
                        onRestart={handleRestart}
                        questions={questions}
                      />
                    </details>
                  ) : (
                    <ResultsView
                      answers={answers}
                      imageResults={imageResults}
                      onRestart={handleRestart}
                      questions={questions}
                    />
                  )}
                </>
              )}
            </div>
          </div>
        </Container>
      </Section>

      <Section aria-labelledby="tse-concept-heading">
        <Container>
          <div className="max-w-4xl">
            <Reveal>
              <span className="inline-flex min-h-8 items-center rounded-full border border-charcoal/25 px-3 py-1 font-body text-xs font-medium text-muted">
                {tseConcept.badge}
              </span>
              <h2
                className="mt-4 font-heading text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl"
                id="tse-concept-heading"
              >
                {productName}
              </h2>
            </Reveal>

            <p className="mt-4 max-w-3xl font-body text-base leading-7 text-charcoal sm:text-lg sm:leading-8">
              {tseConcept.intro}
            </p>
            <p className="mt-3 max-w-3xl border-l-2 border-charcoal/30 pl-4 font-body text-base leading-7 text-charcoal">
              {tseConcept.clarifier}
            </p>

            <div className="mt-10">
              <h3 className="font-heading text-xl font-semibold text-charcoal">
                {tseConcept.howItWorksTitle}
              </h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {tseConcept.howItWorks.map((item) => (
                  <div
                    className="rounded-lg border border-charcoal/20 bg-ivory p-5"
                    key={item.title}
                  >
                    <p className="font-heading text-base font-semibold text-charcoal">
                      {item.title}
                    </p>
                    <p className="mt-2 font-body text-sm leading-6 text-muted">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <h3 className="font-heading text-xl font-semibold text-charcoal">
                {tseConcept.modulesTitle}
              </h3>
              <ol className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                {tseConcept.modules.map((mod) => (
                  <li
                    className="rounded-lg border border-charcoal/20 bg-ivory p-5"
                    key={mod.number}
                  >
                    <p className="font-heading text-base font-semibold text-charcoal">
                      {mod.number}. {mod.title}
                    </p>
                    <p className="mt-1.5 font-body text-sm leading-6 text-muted">{mod.text}</p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-10">
              <h3 className="font-heading text-xl font-semibold text-charcoal">
                {tseConcept.principlesTitle}
              </h3>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 font-body text-base leading-7 text-charcoal">
                {tseConcept.principles.map((principle) => (
                  <li key={principle}>{principle}</li>
                ))}
              </ul>
            </div>

            <p className="mt-8 max-w-3xl font-body text-base leading-7 text-muted">
              {tseConcept.statusParagraph}
            </p>

            <Link
              className="mt-7 inline-flex min-h-12 items-center justify-center rounded-md bg-charcoal px-5 font-body text-sm font-medium text-ivory transition-colors hover:bg-charcoal/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
              to="/contact"
            >
              {tseConcept.cta}
            </Link>
          </div>
        </Container>
      </Section>
    </>
  );
}
