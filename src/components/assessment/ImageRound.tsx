import { motion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { assessmentContent } from "../../data/content";
import { usePrefersReducedMotion } from "../../hooks/usePrefersReducedMotion";
import type { Question, StimulusImage } from "../../types/question";

export interface ImageRoundResult {
  chosenId: string | null;
  responseMs: number;
  usedTimer: boolean;
}

interface ImageRoundProps {
  question: Question;
  onComplete: (result: ImageRoundResult) => void;
}

function shuffleImages(images: StimulusImage[]): StimulusImage[] {
  const copy = [...images];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function ImageRound({ question, onComplete }: ImageRoundProps) {
  const [stage, setStage] = useState<"pre" | "active">("pre");
  const [noTimer, setNoTimer] = useState(false);
  const [activeNoTimer, setActiveNoTimer] = useState(false);
  const [shuffledImages, setShuffledImages] = useState<StimulusImage[]>(
    () => question.images ?? [],
  );
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [remainingFraction, setRemainingFraction] = useState(1);
  const [announcement, setAnnouncement] = useState("");

  const preHeadingRef = useRef<HTMLHeadingElement>(null);
  const activeHeadingRef = useRef<HTMLHeadingElement>(null);
  const noTimerRef = useRef(false);
  const activeNoTimerRef = useRef(false);
  const startTimeRef = useRef<number>(0);
  const completedRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const shouldReduceMotion = usePrefersReducedMotion();

  const { imageRound } = assessmentContent.demo;
  const limitSeconds = question.timeLimitSeconds ?? 8;
  const limitMs = limitSeconds * 1000;

  const clearAllTimers = useCallback(() => {
    for (const timerId of timersRef.current) {
      window.clearTimeout(timerId);
      window.clearInterval(timerId);
    }
    timersRef.current = [];
  }, []);

  useEffect(() => {
    preHeadingRef.current?.focus();
    return () => {
      clearAllTimers();
    };
  }, [clearAllTimers]);

  const finishRound = useCallback(
    (result: ImageRoundResult, delayBeforeFadeMs: number) => {
      const fadeDurationMs = shouldReduceMotion ? 0 : 200;

      const fadeTimer = window.setTimeout(() => {
        setIsFadingOut(true);
        const completeTimer = window.setTimeout(() => {
          onComplete(result);
        }, fadeDurationMs);
        timersRef.current.push(completeTimer);
      }, delayBeforeFadeMs);

      timersRef.current.push(fadeTimer);
    },
    [onComplete, shouldReduceMotion],
  );

  function handleStart() {
    clearAllTimers();
    const withoutTimer = noTimerRef.current || noTimer;
    activeNoTimerRef.current = withoutTimer;
    setActiveNoTimer(withoutTimer);
    completedRef.current = false;
    setSelectedId(null);
    setIsFadingOut(false);
    setRemainingFraction(1);
    setShuffledImages(shuffleImages(question.images ?? []));
    setAnnouncement(imageRound.startedAnnouncement);
    startTimeRef.current = performance.now();
    setStage("active");

    const focusTimer = window.setTimeout(() => {
      activeHeadingRef.current?.focus();
    }, 0);
    timersRef.current.push(focusTimer);

    if (!withoutTimer) {
      const intervalId = window.setInterval(() => {
        const elapsed = performance.now() - startTimeRef.current;
        const nextRemaining = Math.max(0, 1 - elapsed / limitMs);
        setRemainingFraction(nextRemaining);
      }, 50);

      const timeoutId = window.setTimeout(() => {
        if (completedRef.current) return;
        completedRef.current = true;
        clearAllTimers();
        setRemainingFraction(0);
        setAnnouncement(imageRound.timeoutAnnouncement);
        finishRound(
          {
            chosenId: null,
            responseMs: limitMs,
            usedTimer: true,
          },
          0,
        );
      }, limitMs);

      timersRef.current.push(intervalId, timeoutId);
    }
  }

  function handleSelect(imageId: string) {
    if (completedRef.current || stage !== "active") return;
    completedRef.current = true;
    clearAllTimers();

    const responseMs = Math.max(0, Math.round(performance.now() - startTimeRef.current));
    setSelectedId(imageId);

    finishRound(
      {
        chosenId: imageId,
        responseMs,
        usedTimer: !activeNoTimerRef.current,
      },
      250,
    );
  }

  if (stage === "pre") {
    return (
      <div className="space-y-5">
        <h3
          className="font-heading text-xl font-semibold leading-snug text-charcoal focus:outline-none sm:text-2xl"
          ref={preHeadingRef}
          tabIndex={-1}
        >
          {question.text}
        </h3>
        <p className="font-body text-base leading-7 text-charcoal">
          {imageRound.preScreenText}
        </p>

        <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 font-body text-sm text-charcoal">
          <input
            checked={noTimer}
            className="h-4 w-4 accent-charcoal"
            onChange={(event) => {
              const checked = event.target.checked;
              noTimerRef.current = checked;
              setNoTimer(checked);
            }}
            type="checkbox"
          />
          <span>{imageRound.noTimerLabel}</span>
        </label>

        <div>
          <button
            className="inline-flex min-h-11 items-center justify-center rounded-md bg-charcoal px-5 font-body text-sm font-medium text-ivory transition-colors hover:bg-charcoal/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
            onClick={handleStart}
            type="button"
          >
            {imageRound.startCta}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div aria-live="polite" className="sr-only" role="status">
        {announcement}
      </div>

      <h3
        className="font-heading text-xl font-semibold leading-snug text-charcoal focus:outline-none sm:text-2xl"
        ref={activeHeadingRef}
        tabIndex={-1}
      >
        {question.text}
      </h3>

      {!activeNoTimer && (
        <div aria-hidden="true" className="h-1.5 w-full overflow-hidden rounded-full bg-charcoal/12">
          <div
            className="h-full rounded-full bg-tendency"
            style={{ width: `${remainingFraction * 100}%` }}
          />
        </div>
      )}

      <motion.div
        animate={{ opacity: isFadingOut ? 0 : 1 }}
        className="grid grid-cols-2 gap-3 rounded-lg bg-[#FCF2E1] p-2 sm:gap-4 sm:p-3 md:grid-cols-3"
        initial={false}
        transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
      >
        {shuffledImages.map((image) => {
          const isSelected = selectedId === image.id;
          return (
            <button
              aria-label={image.caption}
              className={`group relative block min-h-11 w-full cursor-pointer overflow-hidden rounded-lg border-2 bg-[#FCF2E1] p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal ${
                isSelected
                  ? "border-charcoal ring-2 ring-charcoal/25"
                  : "border-transparent hover:border-charcoal/25"
              }`}
              disabled={isFadingOut}
              key={image.id}
              onClick={() => handleSelect(image.id)}
              type="button"
            >
              <img
                alt={image.caption}
                className="block h-auto w-full rounded-md select-none"
                draggable={false}
                height={640}
                src={image.src}
                width={640}
              />
            </button>
          );
        })}
      </motion.div>
    </div>
  );
}
