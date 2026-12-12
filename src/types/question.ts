export type QuestionType = "single" | "scale" | "text" | "image";

export type Section =
  | "tendencies"
  | "situations"
  | "emotions"
  | "organisation"
  | "reflection";

export interface StimulusImage {
  id: string;
  src: string;
  caption: string;
}

export interface Question {
  id: string;
  section: Section;
  type: QuestionType;
  text: string;
  options?: string[];
  scaleLabels?: [string, string];
  images?: StimulusImage[];
  timeLimitSeconds?: number;
  optional?: boolean;
  track?: "all" | "student" | "working";
}
