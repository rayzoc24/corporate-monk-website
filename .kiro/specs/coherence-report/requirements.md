# Requirements Document

## Introduction

After a user completes the Corporate Monk demo assessment and submits the `LeadCaptureForm`, the website currently shows only their raw answers back to them. This feature replaces that static display with a **personalised Coherence Report**: a reflective, LLM-generated narrative written in the founder's voice that interprets the user's responses through the Coherence framework (Tendencies, Situations, Emotions, Conscious Awareness, Karma). The report is generated server-side by a Vercel serverless function so API keys are never exposed in the browser. It is displayed inline on the results page alongside the existing raw-answer view, which is demoted to a secondary/collapsible section. If the endpoint is unavailable or not configured, the existing raw-answer view is preserved as the graceful fallback.

The feature must respect every hard rule in `context.md`: no false scientific claims, no personality labels or scores, every claim labelled honestly as a reflective synthesis, and tone that is calm, thoughtful, and philosophical without being clinical.

## Glossary

| Term | Definition |
|---|---|
| **Coherence Report** | The LLM-generated personalised narrative returned to the user after assessment completion. |
| **Coherence framework** | The five-component model of Tendencies, Situations, Emotions, Conscious Awareness, and Karma as defined in `src/data/content.ts` and `context.md`. |
| **Serverless function** | A Vercel Edge / Node.js function deployed under `api/` that proxies LLM calls and keeps secret keys out of the browser bundle. |
| **Report payload** | The structured JSON the serverless function returns to the browser, containing headline, summary, dimension insights, reflection prompt, research connections, and disclaimer. |
| **Fallback mode** | The state where the Coherence Report is unavailable (endpoint not configured, network error, or LLM error) and only the raw-answer view is shown. |
| **LLM** | A large language model (Gemini or OpenAI) called via its REST API from the serverless function. |
| **AssessmentContact** | The `{ name, email, role: "individual" \| "company" }` object collected by `LeadCaptureForm`. |
| **AssessmentSubmissionPayload** | The object produced by `buildAssessmentPayload(...)` in `src/lib/submitAssessment.ts`, containing `submittedAt`, `contact`, and `responses`. |
| **DemoPhase** | The state machine in `Assessment.tsx` with values `"intro" \| "loading" \| "error" \| "questions" \| "capture" \| "results"`. |
| **Dimension insight** | A short paragraph of reflection for each of the three primary Coherence dimensions: Tendencies, Situations, and Emotions. |
| **Research connection** | A reference to an established, real-world concept (e.g. Self-Determination Theory) included in the report as intellectual context. |
| **Individual role** | A user who selected "Individual" in `LeadCaptureForm`, exploring personal coherence and alignment. |
| **Company role** | A user who selected "Company / Organisation" in `LeadCaptureForm`, exploring team and culture alignment. |

## Requirements

---

### Requirement 1: Serverless Report Generation Endpoint

**User Story:** As the system, I need a secure backend endpoint that accepts assessment data and returns a structured Coherence Report so that the LLM API key is never shipped in the browser bundle.

#### Acceptance Criteria

1.1 THE system SHALL provide a serverless function at `api/generate-report.ts` that accepts HTTP POST requests with a JSON body matching the `AssessmentSubmissionPayload` schema (`submittedAt`, `contact.name`, `contact.email`, `contact.role`, `responses` array).

1.2 WHEN the POST body fails Zod validation, THE system SHALL return HTTP 400 with a JSON error body describing the validation failure.

1.3 WHEN the `GEMINI_API_KEY` environment variable is set, THE system SHALL call the Gemini REST API; WHERE `OPENAI_API_KEY` is set instead, THE system SHALL call the OpenAI Chat Completions API.

1.4 IF neither `GEMINI_API_KEY` nor `OPENAI_API_KEY` is set, THEN THE system SHALL return HTTP 503 with a JSON body `{ "error": "report_unavailable", "reason": "not_configured" }`.

1.5 THE system SHALL send a system prompt to the LLM that instructs it to adopt the founder's voice: calm, thoughtful, philosophical yet practical, free of corporate jargon, and explicitly non-clinical and non-diagnostic.

1.6 THE system SHALL include in the system prompt the full Coherence framework context (Tendencies, Situations, Emotions, Conscious Awareness, Karma) so the LLM can anchor the reflection correctly.

1.7 WHEN `contact.role` is `"company"`, THE system SHALL instruct the LLM to frame the reflection through an organisational lens (team culture, leadership alignment, collective engagement) rather than a purely personal one.

1.8 THE system SHALL instruct the LLM to include a "Related Research & Perspectives" section referencing at least two established, real-world concepts (e.g. Kristof-Brown Person–Organisation Fit, Deci & Ryan Self-Determination Theory, James Gross Emotion Regulation) and to note explicitly that Coherence itself is an emerging reflective framework, not a validated psychometric instrument.

1.9 THE system SHALL require the LLM to respond in structured JSON conforming to: `{ headline: string, summary: string, dimensionInsights: { tendencies: string, situations: string, emotions: string, alignment: string }, reflectionPrompt: string, researchConnections: Array<{ title: string, authorOrConcept: string, relevance: string }> }`.

1.10 IF the LLM call fails or returns malformed JSON, THEN THE system SHALL return HTTP 502 with a JSON body `{ "error": "report_unavailable", "reason": "llm_error" }`.

1.11 THE system SHALL set `Content-Type: application/json` and appropriate CORS headers on every response so the browser client can consume it without preflight issues.

1.12 THE system SHALL never log or forward `contact.email` or any personally identifiable information to the LLM prompt.

---

### Requirement 2: Report Generation Client Flow

**User Story:** As a user who has completed the demo assessment, I want the website to automatically generate my personalised Coherence Report while transitioning to the results view so I do not have to take any extra steps.

#### Acceptance Criteria

2.1 WHEN the user submits `LeadCaptureForm`, THE system SHALL fire two parallel async operations: `submitAssessmentToSheets` (existing) and a POST to `api/generate-report` using the same `AssessmentSubmissionPayload`.

2.2 THE system SHALL transition `DemoPhase` to `"results"` immediately after both operations are initiated, without waiting for the report to arrive, so the Google Sheets submission does not block the UI.

2.3 WHILE the Coherence Report is being fetched, THE system SHALL display a calm loading state within the results view that communicates the report is being prepared.

2.4 IF the fetch to `api/generate-report` resolves with a non-2xx HTTP status or a network error, THEN THE system SHALL enter fallback mode without surfacing a technical error message to the user.

2.5 THE system SHALL store the report generation state in a dedicated React state variable (not mixed into `submissionStatus`) so the two async flows remain independent.

---

### Requirement 3: Coherence Report Display

**User Story:** As a user, I want to read a thoughtful personalised reflection on my Coherence assessment answers so I can deepen my self-understanding.

#### Acceptance Criteria

3.1 WHEN the Coherence Report has loaded successfully, THE system SHALL render it at the top of the results view, before the raw-answer section.

3.2 THE system SHALL render the report headline using `font-heading` typography at a size equivalent to `text-2xl` or larger, in `text-charcoal`.

3.3 THE system SHALL render the summary paragraph and dimension insights using `font-body` typography, `text-charcoal`, on a `bg-paper` or `bg-ivory` surface with `border-charcoal/20` borders, consistent with the existing editorial design system.

3.4 THE system SHALL render dimension insights for Tendencies, Situations, and Emotions with their respective accent colours (`tendency` blue, `situation` ochre, `emotion` rose) as visual indicators, matching the site-wide colour mapping.

3.5 THE system SHALL render the `reflectionPrompt` field as a typographically distinct block (e.g. using `font-heading` or `font-body` italic, Playfair Display, or a left-border treatment) to invite personal reflection.

3.6 THE system SHALL render the Research Connections section as a list of titled entries, each showing `title`, `authorOrConcept`, and `relevance`, clearly separated from the reflective narrative.

3.7 THE system SHALL display a visible disclaimer immediately below the report headline or at the bottom of the report section stating that the report is a reflective synthesis and not a psychological diagnosis, clinical assessment, or validated measurement.

3.8 THE system SHALL demote the existing raw-answer view to a secondary section below the Coherence Report, clearly labelled (e.g. "Your responses") and visually subordinate.

---

### Requirement 4: Fallback and Error Resilience

**User Story:** As a user, I want the results page to always show something useful, even if the AI report cannot be generated.

#### Acceptance Criteria

4.1 IF the Coherence Report endpoint is not configured (HTTP 503) or returns an error (HTTP 4xx / 5xx / network failure), THEN THE system SHALL display only the existing `ResultsView` raw-answer output with no visual disruption or broken layout.

4.2 IF the Coherence Report is unavailable, THEN THE system SHALL display a subtle inline notice (e.g. small muted text) explaining that the personalised report is not available at this time, without alarming language.

4.3 THE system SHALL never show a blank page, unhandled exception, or broken UI element as a result of the report generation failing.

4.4 WHILE the report is loading, THE system SHALL keep the raw-answer section accessible below the loading indicator so the user can read their answers without waiting.

---

### Requirement 5: Tone, Voice, and Content Integrity

**User Story:** As the founder, I want every word of the generated report to reflect the Coherence philosophy accurately and honestly so the product maintains its intellectual integrity.

#### Acceptance Criteria

5.1 THE system SHALL instruct the LLM to avoid diagnostic language, personality labels, numerical scores, and any claim of scientific validation in the generated report.

5.2 THE system SHALL instruct the LLM to refer to the report as a "reflective synthesis" rather than a diagnosis, assessment result, or measurement.

5.3 THE system SHALL instruct the LLM to write in short paragraphs, avoid corporate jargon, and address the user directly (second person "you") in a tone matching the site's voice: thought-provoking, curious, and human-centred.

5.4 THE system SHALL instruct the LLM never to use the phrases "unlock your full potential", "revolutionise", or marketing superlatives inconsistent with the site's voice guidelines in `context.md`.

5.5 WHERE `contact.role` is `"individual"`, THE system SHALL ensure the report addresses personal tendencies, individual situations, and subjective emotional experience; WHERE `contact.role` is `"company"`, THE system SHALL ensure the report addresses organisational culture, collective situations, and team-level dynamics.

---

### Requirement 6: Environment Configuration and Build Integrity

**User Story:** As a developer, I want the new environment variables and build artefacts to be documented and produce zero TypeScript or build errors.

#### Acceptance Criteria

6.1 THE system SHALL add `GEMINI_API_KEY=` and `OPENAI_API_KEY=` entries to `.env.example` with inline comments explaining their purpose and that only one is needed.

6.2 THE system SHALL add a `VITE_REPORT_ENDPOINT=` entry to `.env.example` with a comment explaining it defaults to `/api/generate-report` when left blank.

6.3 THE system SHALL produce zero TypeScript compilation errors when `npm run build` (`tsc -b && vite build`) is executed against the updated codebase.

6.4 THE system SHALL produce zero Vite build errors when `npm run build` is executed against the updated codebase.

6.5 THE system SHALL keep all new API key environment variables server-side only (no `VITE_` prefix) so Vite does not bundle them into the client build.
