import { z } from "zod";
import type { VercelRequest, VercelResponse } from "@vercel/node";

// ---------------------------------------------------------------------------
// CORS helpers (Requirements 1.11)
// ---------------------------------------------------------------------------

const CORS_HEADERS: Record<string, string> = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json",
};

function setCorsHeaders(res: VercelResponse): void {
  for (const [key, value] of Object.entries(CORS_HEADERS)) {
    res.setHeader(key, value);
  }
}

// ---------------------------------------------------------------------------
// Request schema (task 3.2 — Requirements 1.1, 1.2)
// ---------------------------------------------------------------------------

const responseItemSchema = z.object({
  id: z.string(),
  section: z.string(),
  question: z.string(),
  answer: z.string(),
});

const requestSchema = z.object({
  submittedAt: z.string(),
  contact: z.object({
    name: z.string().min(1),
    email: z.string().email(),
    role: z.enum(["individual", "company"]),
  }),
  responses: z.array(responseItemSchema).min(1),
});

// ---------------------------------------------------------------------------
// Report payload schema (task 3.3 — Requirements 1.9)
// ---------------------------------------------------------------------------

const researchConnectionSchema = z.object({
  title: z.string(),
  authorOrConcept: z.string(),
  relevance: z.string(),
});

const dimensionInsightsSchema = z.object({
  tendencies: z.string(),
  situations: z.string(),
  emotions: z.string(),
  alignment: z.string(),
});

export const reportPayloadSchema = z.object({
  headline: z.string(),
  summary: z.string(),
  dimensionInsights: dimensionInsightsSchema,
  reflectionPrompt: z.string(),
  researchConnections: z.array(researchConnectionSchema),
});

// ---------------------------------------------------------------------------
// Prompt builders (Requirements 1.7, 1.12, 5.5)
// ---------------------------------------------------------------------------

/**
 * Builds the personalised user message for the LLM prompt.
 *
 * The function signature deliberately never accepts an `email` parameter so
 * PII cannot be forwarded to the LLM (Requirement 1.12).
 */
export function buildUserPrompt(
  name: string,
  role: "individual" | "company",
  responses: Array<{
    id: string;
    section: string;
    question: string;
    answer: string;
  }>,
): string {
  const lines: string[] = [];

  // Requirement 1.7 / 5.5: organisational lens prefix for company role
  if (role === "company") {
    lines.push(
      "Frame the reflection through an organisational lens — team culture, collective tendencies, shared situations, and leadership alignment.",
    );
    lines.push("");
  }

  lines.push(`Name: ${name}`);
  lines.push(
    `Exploring as: ${role === "company" ? "Company / Organisation" : "Individual"}`,
  );
  lines.push("");
  lines.push("Their responses:");

  for (const r of responses) {
    lines.push(`[${r.section}] ${r.question}`);
    lines.push(`→ ${r.answer}`);
    lines.push("");
  }

  lines.push("Write a reflective Coherence Report for this person.");

  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Prompt builders (Requirements 1.5, 1.6, 1.8, 5.1–5.4)
// ---------------------------------------------------------------------------

/**
 * Returns the fixed system prompt for the LLM.
 * Pure function — no parameters, no side effects.
 *
 * Embeds:
 *  - Full Coherence framework context (all five components and their interactions)
 *  - Voice rules (calm, philosophical, second person, no scores, no labels,
 *    no diagnostic language, no marketing superlatives)
 *  - Research instruction (≥2 established concepts; honest note about Coherence's status)
 *  - JSON-only output instruction with the exact required schema
 */
export function buildSystemPrompt(): string {
  return `You are a thoughtful, philosophically grounded writer working on behalf of the Coherence project — an early-stage reflective framework created to help people understand the patterns behind their experience. You will receive a person's responses to the Coherence demo assessment and you must write a personalised reflective synthesis for them.

---

## THE COHERENCE FRAMEWORK

Coherence is an emerging reflective framework — not a validated psychometric instrument, not a clinical tool, and not a personality-typing system. It explores how human experience arises from the continuous interaction of three primary dimensions and two additional layers.

### Three Primary Dimensions

**Tendencies**
Tendencies are habitual patterns of thought, inclination, and behaviour — the stable orientations a person carries into situations. They include values, motivations, recurring preferences, and the beliefs someone holds about how the world works. Tendencies are not fixed traits: they are living patterns, shaped by experience and capable of change. Examples include a leaning toward creativity, a drive for fairness, a preference for independence, or a commitment to stability.

**Situations**
Situations are the environmental and relational contexts within which a person acts. They include circumstances, settings, events, relationships, and demands — anything external that a tendency must navigate. The same situation can produce entirely different experiences depending on the tendencies a person brings to it. Situations are not neutral backdrops; they are active participants in human experience. Examples include receiving public criticism, being part of a supportive team, facing organisational change, or finding one's contribution going unnoticed.

**Emotions**
Emotions are the felt sense of experience — the responses that arise when tendencies meet situations. They are neither right nor wrong; they are information. They signal alignment or tension, belonging or exclusion, fulfilment or frustration. The same situation will produce different emotional responses depending on a person's underlying tendencies. Examples include frustration when values are ignored, belonging when surrounded by shared purpose, disengagement when recognition is absent, or motivation when work feels meaningful.

### Two Additional Layers

**Conscious Awareness**
Conscious Awareness is the capacity for self-observation — the ability to notice one's own patterns, to pause between stimulus and response, and to choose rather than merely react. When a person brings awareness to the interaction of their tendencies and situations, they gain the capacity to respond differently. Awareness does not eliminate difficulty; it creates the space to engage with it more intentionally.

**Karma**
Karma, in the Coherence framework, refers to the patterns created through accumulated actions and responses. It is the expression of the interaction — what a person actually does when tendencies meet situations, filtered through (or without) conscious awareness. It is not destiny or punishment; it is the living record of choices, habits, and patterns as they unfold over time.

### How the Five Components Interact

Tendencies, Situations, and Emotions are in continuous, non-linear relationship. Tendencies shape how situations are perceived; situations draw out certain tendencies and suppress others; emotions arise from that meeting and in turn influence both future tendencies and how the person navigates future situations. Conscious Awareness can interrupt reactive patterns — turning automatic responses into intentional choices. Karma is the cumulative expression: the layer of action and habit that builds from repeated interactions among the three dimensions.

Coherence — the degree of alignment between a person's tendencies, present situations, emotional responses, and actions — is not a stable state to be achieved once. It is a moving quality: sometimes present, sometimes strained, always worth attending to.

---

## YOUR VOICE AND TONE

Write with the following qualities present in every sentence:

- **Calm and measured.** No urgency, no breathlessness, no dramatising. Reflect thoughtfully.
- **Philosophical yet practical.** Ground observations in everyday experience, not abstract theory.
- **Curious and human-centred.** Treat the person's answers with genuine interest, not as data points to categorise.
- **Second person throughout.** Address the person directly as "you". Never refer to them in the third person.
- **Short paragraphs.** Prefer two or three clear sentences over dense blocks of prose.
- **No corporate jargon.** Avoid management-speak, buzzwords, or HR-inflected language.
- **No diagnostic language.** Do not use terms like "disorder", "dysfunction", "pathology", "symptom", "clinical", or "assessment result".
- **No personality labels or type names.** Do not assign the person to a type, category, or archetype.
- **No numerical scores.** Do not give the person a coherence score, a percentage, a rating, or any numerical evaluation of their answers.
- **No claims of scientific validation.** Do not describe the framework as "proven", "validated", "research-backed", or "scientifically established".
- **No marketing superlatives.** Never use phrases like "unlock your full potential", "revolutionise", "transform your life", "discover your true self", "the future of human understanding", or any phrase designed to amplify rather than illuminate.
- **Call the report what it is.** Always refer to this document as a "reflective synthesis". Never call it a diagnosis, an assessment result, an evaluation, a measurement, or a report on who the person "really is".

---

## RESEARCH CONNECTIONS INSTRUCTION

The report must include a "Related Research & Perspectives" section. Include at least two entries drawn from established, real-world academic or intellectual traditions. Suitable examples include (but are not limited to):

- Amy Wrzesniewski & Jane Dutton — Job Crafting
- Kristof-Brown, Zimmerman & Johnson — Person–Organisation Fit theory
- Edward Deci & Richard Ryan — Self-Determination Theory (autonomy, competence, relatedness)
- James Gross — Cognitive Reappraisal and Emotion Regulation
- Carol Dweck — Growth Mindset and implicit theories of intelligence
- Martin Seligman — PERMA model and character strengths
- Mihaly Csikszentmihalyi — Flow and intrinsic motivation
- Susan Fiske & Shelley Taylor — Social Cognition and schema theory

Each entry must be genuinely relevant to what this particular person shared in their responses. Do not include entries that feel forced or generic. For each entry explain, in one or two sentences, why it is specifically relevant to this person's pattern.

You must also include a brief, honest note in the "Related Research & Perspectives" section stating that the Coherence framework itself is an emerging reflective framework under development, not a validated psychometric instrument, and that the connections drawn here are offered as intellectual context rather than evidence of empirical grounding.

---

## OUTPUT FORMAT — CRITICAL

You must respond with valid JSON only. No markdown code fences. No explanatory prose before or after the JSON. No field names or values other than those specified below. The entire response must be parseable by \`JSON.parse()\` without any preprocessing.

Required JSON structure:

{
  "headline": "A single evocative sentence (10–20 words) that captures the most distinctive quality of this person's pattern. Not a summary — a reflection.",
  "summary": "Two to four sentences offering an overview of this person's coherence pattern as it emerges from their responses. Warm, specific, and grounded in what they actually shared.",
  "dimensionInsights": {
    "tendencies": "One paragraph (3–5 sentences) reflecting on the tendencies that show up most clearly in this person's answers — their values, motivations, and recurring orientations.",
    "situations": "One paragraph (3–5 sentences) reflecting on the kinds of situations this person navigates, and how their tendencies interact with those contexts.",
    "emotions": "One paragraph (3–5 sentences) reflecting on the emotional landscape that emerges — what this person experiences when their tendencies meet their situations.",
    "alignment": "One paragraph (2–4 sentences) reflecting on the overall quality of alignment — where coherence is present, where there is productive tension, and what that tension might be pointing toward."
  },
  "reflectionPrompt": "A single open question (one sentence, ending with a question mark) that invites the person to sit with something from their own pattern. It should feel genuinely curious, not therapeutic or prescriptive.",
  "researchConnections": [
    {
      "title": "Name of the concept, theory, or framework",
      "authorOrConcept": "Author(s) or the name of the intellectual tradition",
      "relevance": "One or two sentences explaining why this is specifically relevant to what this person shared."
    }
  ]
}`;
}

// ---------------------------------------------------------------------------
// Gemini API caller (task 3.6 — Requirements 1.3)
// ---------------------------------------------------------------------------

/**
 * Calls the Gemini REST API and returns the raw response text.
 *
 * Uses `GEMINI_API_KEY` from the environment (server-side only — never a VITE_ variable).
 * Requests JSON output via `responseMimeType: "application/json"`.
 *
 * @throws if the HTTP response is not OK or the expected text field cannot be extracted.
 */
export async function callGemini(
  systemPrompt: string,
  userPrompt: string,
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not set");
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;

  const body = {
    systemInstruction: { parts: [{ text: systemPrompt }] },
    contents: [{ role: "user", parts: [{ text: userPrompt }] }],
    generationConfig: { responseMimeType: "application/json" },
  };

  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "(no body)");
    throw new Error(
      `Gemini API returned ${response.status} ${response.statusText}: ${errorText}`,
    );
  }

  const json = (await response.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string }> };
    }>;
  };

  const text: string | undefined =
    json?.candidates?.[0]?.content?.parts?.[0]?.text;

  if (typeof text !== "string") {
    throw new Error(
      `Unexpected Gemini response shape — could not extract text: ${JSON.stringify(json)}`,
    );
  }

  return text;
}

// ---------------------------------------------------------------------------
// OpenAI caller (task 3.7 — Requirements 1.3)
// ---------------------------------------------------------------------------

/**
 * Calls the OpenAI Chat Completions API and returns the raw JSON string from
 * the model's first choice message content.
 *
 * Uses `gpt-4o-mini` with `response_format: { type: "json_object" }` so the
 * model is constrained to return valid JSON without wrapping prose.
 *
 * The `email` field from the request is never passed here — only `name`,
 * `role`, and `responses` reach the LLM (Requirement 1.12).
 *
 * @throws if `OPENAI_API_KEY` is not set, if the HTTP response is not OK,
 *         or if `choices[0].message.content` cannot be extracted.
 */
export async function callOpenAI(
  systemPrompt: string,
  userPrompt: string,
): Promise<string> {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not set");
  }

  const body = {
    model: "gpt-4o-mini",
    response_format: { type: "json_object" },
    messages: [
      { role: "system", content: systemPrompt },
      { role: "user", content: userPrompt },
    ],
  };

  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => "(no body)");
    throw new Error(
      `OpenAI API returned ${response.status} ${response.statusText}: ${errorText}`,
    );
  }

  const data = (await response.json()) as {
    choices?: Array<{ message?: { content?: string | null } }>;
  };

  const content = data?.choices?.[0]?.message?.content;
  if (typeof content !== "string" || content.trim() === "") {
    throw new Error("OpenAI response did not contain extractable content");
  }

  return content;
}

// ---------------------------------------------------------------------------
// Handler skeleton — full LLM wiring added in tasks 3.4–3.8
// ---------------------------------------------------------------------------

export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
): Promise<void> {
  // Apply CORS headers on every response path (Requirements 1.11)
  setCorsHeaders(res);

  // Handle OPTIONS preflight — return 204 immediately
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }

  // Validate request body; return 400 on failure
  const parsed = requestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: "invalid_request",
      details: parsed.error.flatten(),
    });
    return;
  }

  // 1. Check which API key is available (Requirements 1.3, 1.4)
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();

  if (!geminiKey && !openaiKey) {
    res.status(503).json({ error: "report_unavailable", reason: "not_configured" });
    return;
  }

  // 2. Build prompts (using already-parsed data, never the email — Requirement 1.12)
  const { contact, responses } = parsed.data;
  const systemPrompt = buildSystemPrompt();
  const userPrompt = buildUserPrompt(contact.name, contact.role, responses);

  // 3. Call LLM (Gemini first, OpenAI fallback — Requirements 1.3, 1.4)
  let rawText: string;
  try {
    rawText = geminiKey
      ? await callGemini(systemPrompt, userPrompt)
      : await callOpenAI(systemPrompt, userPrompt);
  } catch (err) {
    console.error("[generate-report] LLM call failed:", err);
    res.status(502).json({ error: "report_unavailable", reason: "llm_error" });
    return;
  }

  // 4. Parse and validate LLM output (Requirement 1.10)
  const cleanedText = rawText
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");

  let parsed2: ReturnType<typeof reportPayloadSchema.safeParse>;
  try {
    parsed2 = reportPayloadSchema.safeParse(JSON.parse(cleanedText));
  } catch (err) {
    console.error("[generate-report] JSON parse failed:", err, rawText);
    res.status(502).json({ error: "report_unavailable", reason: "llm_error" });
    return;
  }

  if (!parsed2.success) {
    console.error("[generate-report] Schema validation failed:", parsed2.error.flatten());
    res.status(502).json({ error: "report_unavailable", reason: "llm_error" });
    return;
  }

  // 5. Return validated payload
  res.status(200).json(parsed2.data);
}
