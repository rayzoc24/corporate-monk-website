import { z } from "zod";
import questionsData from "../data/questions.json";
import type { Question } from "../types/question";

const stimulusImageSchema = z.object({
  id: z.string().min(1),
  src: z.string().min(1),
  caption: z.string().min(1),
});

const questionSchema = z
  .object({
    id: z.string().min(1),
    section: z.enum(["tendencies", "situations", "emotions", "organisation", "reflection"]),
    type: z.enum(["single", "scale", "text", "image"]),
    text: z.string().min(1),
    options: z.array(z.string().min(1)).min(1).optional(),
    scaleLabels: z.tuple([z.string().min(1), z.string().min(1)]).optional(),
    images: z.array(stimulusImageSchema).min(2).max(8).optional(),
    timeLimitSeconds: z.number().min(3).max(30).optional(),
    optional: z.boolean().optional(),
    track: z.enum(["all", "student", "working"]).optional(),
  })
  .superRefine((question, ctx) => {
    if (question.type === "single" && (!question.options || question.options.length === 0)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Question "${question.id}" of type "single" requires options.`,
        path: ["options"],
      });
    }
    if (question.type === "scale" && !question.scaleLabels) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Question "${question.id}" of type "scale" requires scaleLabels.`,
        path: ["scaleLabels"],
      });
    }
    if (
      question.type === "image" &&
      (!question.images || question.images.length < 2 || question.images.length > 8)
    ) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: `Question "${question.id}" of type "image" requires 2 to 8 images.`,
        path: ["images"],
      });
    }
  });

const questionsArraySchema = z.array(questionSchema).min(1);

/**
 * Single question loader so the JSON source can be swapped for a published CSV/sheet later.
 */
export async function loadQuestions(): Promise<Question[]> {
  const parsed = questionsArraySchema.safeParse(questionsData);
  if (!parsed.success) {
    throw new Error("Unable to load demo questions. Please check the question configuration.");
  }
  return parsed.data;
}
