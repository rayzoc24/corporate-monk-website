import type { ImageRoundResult } from "../components/assessment/ImageRound";
import type { Question } from "../types/question";

export type SubmissionStatus = "idle" | "saving" | "saved" | "error" | "unconfigured";

export interface FormattedResponseItem {
  id: string;
  section: string;
  question: string;
  answer: string;
}

export type AudienceRole = "individual" | "company";

export interface AssessmentContact {
  name: string;
  email: string;
  role: AudienceRole;
}

export interface AssessmentSubmissionPayload {
  submittedAt: string;
  contact: AssessmentContact;
  responses: FormattedResponseItem[];
}

function formatQuestionAnswer(
  question: Question,
  rawAnswer: string | number | undefined,
  imageResult: ImageRoundResult | undefined,
): string {
  if (question.type === "image") {
    if (!imageResult || imageResult.chosenId === null) {
      return imageResult && !imageResult.usedTimer
        ? "Chose without a timer"
        : "No choice made in time";
    }
    const chosen = question.images?.find((img) => img.id === imageResult.chosenId);
    const label = chosen ? chosen.caption : imageResult.chosenId;
    const timing = imageResult.usedTimer ? `${imageResult.responseMs}ms` : "no timer";
    return `${label} (${timing})`;
  }

  if (rawAnswer === undefined) return "Skipped";
  if (typeof rawAnswer === "number") return String(rawAnswer);
  const trimmed = rawAnswer.trim();
  return trimmed.length > 0 ? trimmed : "Skipped";
}

export function buildAssessmentPayload(
  questions: Question[],
  answers: Record<string, string | number>,
  imageResults: Record<string, ImageRoundResult>,
  contact: AssessmentContact,
): AssessmentSubmissionPayload {
  return {
    submittedAt: new Date().toISOString(),
    contact,
    responses: questions.map((question) => ({
      id: question.id,
      section: question.section,
      question: question.text,
      answer: formatQuestionAnswer(question, answers[question.id], imageResults[question.id]),
    })),
  };
}

/**
 * Posts assessment responses and contact details to a Google Apps Script Web App
 * URL configured via VITE_SHEETS_WEBHOOK_URL. Uses text/plain to avoid CORS preflight.
 */
export async function submitAssessmentToSheets(
  questions: Question[],
  answers: Record<string, string | number>,
  imageResults: Record<string, ImageRoundResult>,
  contact: AssessmentContact,
): Promise<SubmissionStatus> {
  const webhookUrl = import.meta.env.VITE_SHEETS_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return "unconfigured";
  }

  const payload = buildAssessmentPayload(questions, answers, imageResults, contact);

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return "error";
    }

    return "saved";
  } catch {
    return "error";
  }
}
