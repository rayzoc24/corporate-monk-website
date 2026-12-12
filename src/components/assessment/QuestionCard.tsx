import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { assessmentContent } from "../../data/content";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import type { Question } from "../../types/question";

interface QuestionCardProps {
  question: Question;
  value: string | number | undefined;
  onChange: (value: string | number) => void;
  onNext: () => void;
  onBack: () => void;
  onSkip: () => void;
  canGoBack: boolean;
  isLast: boolean;
}

const scaleValues = [1, 2, 3, 4, 5] as const;

export function QuestionCard({
  question,
  value,
  onChange,
  onNext,
  onBack,
  onSkip,
  canGoBack,
  isLast,
}: QuestionCardProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [showRequiredHint, setShowRequiredHint] = useState(false);
  const shouldReduceMotion = usePrefersReducedMotion();
  const { demo } = assessmentContent;

  useEffect(() => {
    setShowRequiredHint(false);
    headingRef.current?.focus();
  }, [question.id]);

  const hasAnswer =
    value !== undefined && (typeof value === "number" || value.trim().length > 0);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!question.optional && !hasAnswer) {
      setShowRequiredHint(true);
      return;
    }
    onNext();
  }

  function handleOptionSelect(nextValue: string | number) {
    setShowRequiredHint(false);
    onChange(nextValue);
  }

  const textValue = typeof value === "string" ? value : "";
  const headingId = `question-heading-${question.id}`;
  const inputId = `question-input-${question.id}`;

  return (
    <motion.div
      animate={{ opacity: 1 }}
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      key={question.id}
      transition={shouldReduceMotion ? { duration: 0 } : { duration: 0.2 }}
    >
      <form noValidate onSubmit={handleSubmit}>
        <h3
          className="font-heading text-xl font-semibold leading-snug text-charcoal focus:outline-none sm:text-2xl"
          id={headingId}
          ref={headingRef}
          tabIndex={-1}
        >
          {question.text}
        </h3>

        {question.type === "single" && question.options && (
          <fieldset className="mt-6">
            <legend className="sr-only">{question.text}</legend>
            <div className="space-y-2.5">
              {question.options.map((option) => {
                const checked = value === option;
                return (
                  <label
                    className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 font-body text-sm leading-6 transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-charcoal sm:text-base ${
                      checked
                        ? "border-charcoal bg-charcoal/8 text-charcoal"
                        : "border-charcoal/20 bg-ivory text-charcoal hover:border-charcoal/45"
                    }`}
                    key={option}
                  >
                    <input
                      checked={checked}
                      className="sr-only"
                      name={question.id}
                      onChange={() => handleOptionSelect(option)}
                      type="radio"
                      value={option}
                    />
                    <span
                      aria-hidden="true"
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                        checked ? "border-charcoal" : "border-charcoal/45"
                      }`}
                    >
                      {checked && <span className="h-2 w-2 rounded-full bg-charcoal" />}
                    </span>
                    <span>{option}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        )}

        {question.type === "scale" && question.scaleLabels && (
          <fieldset className="mt-6">
            <legend className="sr-only">{question.text}</legend>
            <div className="grid grid-cols-5 gap-2 sm:gap-3">
              {scaleValues.map((num) => {
                const checked = value === num;
                return (
                  <label
                    className={`flex min-h-12 cursor-pointer items-center justify-center rounded-lg border font-body text-base font-medium transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-charcoal ${
                      checked
                        ? "border-charcoal bg-charcoal text-ivory"
                        : "border-charcoal/25 bg-ivory text-charcoal hover:border-charcoal/55"
                    }`}
                    key={num}
                  >
                    <input
                      checked={checked}
                      className="sr-only"
                      name={question.id}
                      onChange={() => handleOptionSelect(num)}
                      type="radio"
                      value={num}
                    />
                    <span>{num}</span>
                  </label>
                );
              })}
            </div>
            <div className="mt-2.5 flex items-center justify-between gap-4 font-body text-xs text-muted sm:text-sm">
              <span>1 = {question.scaleLabels[0]}</span>
              <span>5 = {question.scaleLabels[1]}</span>
            </div>
          </fieldset>
        )}

        {question.type === "text" && (
          <div className="mt-6">
            <label className="sr-only" htmlFor={inputId}>
              {question.text}
            </label>
            <textarea
              className="w-full rounded-lg border border-charcoal/25 bg-ivory p-4 font-body text-base leading-6 text-charcoal placeholder:text-muted focus:border-charcoal focus:outline-2 focus:outline-offset-2 focus:outline-charcoal"
              id={inputId}
              maxLength={demo.maxTextLength}
              onChange={(event) => handleOptionSelect(event.target.value)}
              placeholder={demo.textPlaceholder}
              rows={4}
              value={textValue}
            />
            <p className="mt-2 text-right font-body text-xs text-muted">
              {textValue.length} / {demo.maxTextLength}
            </p>
          </div>
        )}

        {showRequiredHint && (
          <p className="mt-4 font-body text-sm font-medium text-charcoal" role="alert">
            {demo.requiredHint}
          </p>
        )}

        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-charcoal/10 pt-5">
          <div>
            {canGoBack && (
              <button
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-charcoal/25 bg-ivory px-4 font-body text-sm font-medium text-charcoal transition-colors hover:border-charcoal/55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
                onClick={onBack}
                type="button"
              >
                {demo.backCta}
              </button>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            {question.optional && (
              <button
                className="inline-flex min-h-11 items-center justify-center rounded-md border border-charcoal/25 bg-ivory px-4 font-body text-sm font-medium text-muted transition-colors hover:border-charcoal/55 hover:text-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
                onClick={onSkip}
                type="button"
              >
                {demo.skipCta}
              </button>
            )}
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-md bg-charcoal px-5 font-body text-sm font-medium text-ivory transition-colors hover:bg-charcoal/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
              type="submit"
            >
              {isLast ? demo.finishCta : demo.nextCta}
            </button>
          </div>
        </div>
      </form>
    </motion.div>
  );
}
