# Design Document

## Overview

The Coherence Report feature adds a personalised, LLM-generated reflective narrative to the assessment results page. When a user submits the `LeadCaptureForm`, two async operations fire in parallel: the existing Google Sheets submission and a new POST to a Vercel serverless function (`api/generate-report.ts`). The serverless function composes a prompt grounded in the Coherence framework, calls a Gemini or OpenAI LLM, and returns structured JSON. A new React component (`CoherenceReport`) renders this JSON at the top of the results view using the existing design system tokens; the existing `ResultsView` raw-answer display is preserved as a subordinate section and as the graceful fallback.

**Key decisions:**

| Decision | Choice | Rationale |
|---|---|---|
| Hosting target | Vercel serverless function (`api/*.ts`) | The project targets Vercel (context.md §4). No `vercel.json` exists yet, so the standard `api/` convention is used. |
| Primary LLM | Gemini (`GEMINI_API_KEY` checked first) | Gemini Flash is fast and cheap for structured JSON output; OpenAI remains a fully-supported fallback. |
| Response format | JSON mode / structured output | Prevents free-form prose leaking into the shape; makes rendering deterministic. |
| TypeScript scope for `api/` | Separate `tsconfig.api.json` | The existing `tsconfig.app.json` only includes `src`. The `api/` directory needs its own tsconfig targeting Node 18 so `tsc -b` covers both trees. |
| State isolation | Separate `reportState` variable in `Assessment.tsx` | Keeps Google Sheets status and report status independent, satisfying Requirement 2.5. |
| Fallback strategy | Silent degradation, subtle notice | Matches the site's editorial tone — no alarming error UI, just a muted one-line notice and the user's raw answers. |

---

## Architecture

```mermaid
sequenceDiagram
    participant U as User (browser)
    participant A as Assessment.tsx
    participant S as submitAssessmentToSheets
    participant R as api/generate-report.ts
    participant L as LLM API (Gemini / OpenAI)

    U->>A: submits LeadCaptureForm
    A->>A: setPhase("results")
    A->>S: submitAssessmentToSheets() [fire & track]
    A->>R: POST /api/generate-report [fire & track]
    A-->>U: renders results phase immediately
    S-->>A: submissionStatus update
    R->>L: POST with system + user prompt
    L-->>R: structured JSON
    R-->>A: CoherenceReportPayload JSON
    A-->>U: CoherenceReport component renders
```

```mermaid
flowchart TD
    phase["phase = results"] --> parallel["Two parallel promises"]
    parallel --> sheets["submitAssessmentToSheets\n→ submissionStatus"]
    parallel --> report["fetchCoherenceReport\n→ reportState"]
    report --> loading["reportState = loading\n→ show LoadingSkeleton\n+ raw answers below"]
    report --> success["reportState = success\n→ CoherenceReport\n+ raw answers below"]
    report --> fallback["reportState = fallback\n→ subtle notice\n+ raw answers only"]
```

---

## Components and Interfaces

### 1. `api/generate-report.ts` — Vercel Serverless Function

**Runtime:** Node.js 18 (Vercel default). No Edge runtime because the function needs `process.env` and synchronous JSON parsing; Edge would work but adds complexity for no benefit here.

**Request schema (Zod):**

```typescript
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
    // email intentionally excluded from LLM prompt (Req 1.12)
    email: z.string().email(),
    role: z.enum(["individual", "company"]),
  }),
  responses: z.array(responseItemSchema).min(1),
});
```

**Response schema (TypeScript type, also validated with Zod after LLM output):**

```typescript
export interface ResearchConnection {
  title: string;
  authorOrConcept: string;
  relevance: string;
}

export interface DimensionInsights {
  tendencies: string;
  situations: string;
  emotions: string;
  alignment: string;
}

export interface CoherenceReportPayload {
  headline: string;
  summary: string;
  dimensionInsights: DimensionInsights;
  reflectionPrompt: string;
  researchConnections: ResearchConnection[];
}
```

**Handler flow:**

```
1. Parse body with requestSchema.safeParse → 400 on failure
2. Check GEMINI_API_KEY | OPENAI_API_KEY → 503 if neither set
3. Build systemPrompt (see §Prompt Design)
4. Build userPrompt: contact.name, contact.role, formatted responses (no email)
5. Call LLM with JSON mode enabled
6. Parse LLM string output with reportPayloadSchema.safeParse → 502 if malformed
7. Return 200 with CoherenceReportPayload + CORS headers
```

**CORS headers on every response:**

```
Access-Control-Allow-Origin: *
Access-Control-Allow-Methods: POST, OPTIONS
Access-Control-Allow-Headers: Content-Type
Content-Type: application/json
```

**OPTIONS preflight:** handled with an early return of 204.

---

### 2. Prompt Design

**System prompt (always sent):**

The system prompt embeds the full Coherence framework definition, voice rules, and output schema. It never changes based on input — all personalisation happens in the user message.

Key sections of the system prompt:
- Framework context: definitions of Tendencies, Situations, Emotions, Conscious Awareness, Karma, and their interactions.
- Voice rules: calm, philosophical, second person ("you"), no jargon, no scores, no diagnostic language, no marketing superlatives. The report is called a "reflective synthesis".
- Research requirement: include at least two established concepts (Kristof-Brown P–O Fit, Deci & Ryan SDT, James Gross Emotion Regulation, or similar) and state explicitly that Coherence is an emerging framework, not a validated psychometric instrument.
- Output format: respond only with valid JSON matching `CoherenceReportPayload`. No markdown fences, no prose outside the JSON.

**User message (personalised):**

```
Name: {contact.name}
Exploring as: {contact.role === "company" ? "Company / Organisation" : "Individual"}

Their responses:
{responses.map(r => `[${r.section}] ${r.question}\n→ ${r.answer}`).join("\n\n")}

Write a reflective Coherence Report for this person.
```

**Role fork:** when `contact.role === "company"`, an additional sentence is prepended to the user message:
> "Frame the reflection through an organisational lens — team culture, collective tendencies, shared situations, and leadership alignment."

---

### 3. `src/lib/generateReport.ts` — Browser-Side Fetch Utility

```typescript
export type ReportState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: CoherenceReportPayload }
  | { status: "fallback"; reason: "not_configured" | "llm_error" | "network" | "unknown" };

export async function fetchCoherenceReport(
  payload: AssessmentSubmissionPayload,
): Promise<ReportState> {
  const endpoint =
    import.meta.env.VITE_REPORT_ENDPOINT?.trim() || "/api/generate-report";
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      const json = await res.json().catch(() => ({}));
      return { status: "fallback", reason: json?.reason ?? "unknown" };
    }
    const data = await res.json() as CoherenceReportPayload;
    return { status: "success", data };
  } catch {
    return { status: "fallback", reason: "network" };
  }
}
```

---

### 4. `Assessment.tsx` — State Changes

Two new state variables added alongside the existing ones:

```typescript
const [reportState, setReportState] = useState<ReportState>({ status: "idle" });
```

The existing `handleCaptureSubmit` becomes:

```typescript
async function handleCaptureSubmit(contact: AssessmentContact) {
  setSubmissionStatus("saving");
  setReportState({ status: "loading" });
  setPhase("results");                        // transition immediately (Req 2.2)

  const payload = buildAssessmentPayload(questions, answers, imageResults, contact);

  // Fire both in parallel (Req 2.1)
  const [sheetsStatus, report] = await Promise.all([
    submitAssessmentToSheets(questions, answers, imageResults, contact),
    fetchCoherenceReport(payload),
  ]);

  setSubmissionStatus(sheetsStatus);
  setReportState(report);
}
```

The `handleRestart` function resets `reportState` to `{ status: "idle" }`.

The `results` phase JSX passes `reportState` as a prop to the results area:

```tsx
{phase === "results" && (
  <ResultsArea
    answers={answers}
    imageResults={imageResults}
    onRestart={handleRestart}
    questions={questions}
    reportState={reportState}
    submissionStatus={submissionStatus}
  />
)}
```

> **Implementation note:** `ResultsArea` can be an inline fragment in `Assessment.tsx` or a small wrapper component. It is not `ResultsView` — `ResultsView` is left unchanged.

---

### 5. `src/components/assessment/CoherenceReport.tsx` — New Component

Renders the structured report payload using existing design tokens. It is **display-only** — no internal state, no fetch calls.

**Props:**

```typescript
interface CoherenceReportProps {
  report: CoherenceReportPayload;
  contactName: string;
}
```

**Visual structure (top to bottom):**

```
┌─────────────────────────────────────────────────────┐
│  [badge: "Reflective Synthesis"]                    │
│  headline  (font-heading text-2xl+ text-charcoal)   │
│  disclaimer (font-body text-sm text-muted)          │
├─────────────────────────────────────────────────────┤
│  summary paragraph  (font-body text-charcoal)       │
├────────────────┬────────────────┬───────────────────┤
│  Tendencies    │  Situations    │  Emotions         │
│  [blue left    │  [ochre left   │  [rose left       │
│   border]      │   border]      │   border]         │
├─────────────────────────────────────────────────────┤
│  Alignment paragraph (bg-ivory, border-charcoal/20) │
├─────────────────────────────────────────────────────┤
│  Reflection prompt                                  │
│  (Playfair Display italic, border-l-4 border-muted) │
├─────────────────────────────────────────────────────┤
│  Research & Perspectives                            │
│  [list of titled entries]                           │
└─────────────────────────────────────────────────────┘
```

**Dimension accent mapping (site-wide fixed colours):**

| Dimension | Left-border class | Label colour |
|---|---|---|
| Tendencies | `border-tendency` | `text-tendency` |
| Situations | `border-situation` | `text-situation` |
| Emotions | `border-emotion` | `text-emotion` |

**Disclaimer text** (hardcoded in component, not from content.ts since it is a legal/integrity statement):
> "This is a reflective synthesis generated by an AI, not a psychological diagnosis, clinical assessment, or validated measurement. Coherence is an emerging framework under development."

---

### 6. Report Loading State

While `reportState.status === "loading"`, a `ReportLoadingSkeleton` renders in place of `CoherenceReport`. It shows:

- A single-line animated pulse block at heading size (simulates the headline).
- Three narrower pulse blocks for the summary and dimension rows.
- Animation: Tailwind `animate-pulse` on `bg-charcoal/10` rounded rectangles. Respects `prefers-reduced-motion` by using the `Reveal` component pattern (static opacity when motion is reduced).

The raw-answer `ResultsView` renders below the skeleton simultaneously (Req 4.4).

---

### 7. Results Area Layout in `Assessment.tsx`

```tsx
// phase === "results"
<>
  {/* Sheets status notices — unchanged */}
  {submissionStatus === "saved" && <p>...</p>}
  {submissionStatus === "error" && <p>...</p>}

  {/* Report section */}
  {reportState.status === "loading" && <ReportLoadingSkeleton />}
  {reportState.status === "success" && (
    <CoherenceReport report={reportState.data} contactName={contact.name} />
  )}
  {reportState.status === "fallback" && (
    <p className="font-body text-sm text-muted">
      A personalised reflection is not available right now.
    </p>
  )}

  {/* Raw answers — always visible (Req 4.1, 4.4) */}
  <ResultsView
    answers={answers}
    imageResults={imageResults}
    onRestart={handleRestart}
    questions={questions}
  />
</>
```

> When `reportState.status === "success"`, the raw answers section is wrapped in a `<details>` element labelled "Your responses" and visually subordinate. When `reportState.status` is anything else, `ResultsView` renders at its normal visual weight.

---

## Data Models

### `CoherenceReportPayload` (shared between `api/` and `src/`)

Lives in `src/types/report.ts` so both the serverless function (via a path alias or relative import) and the browser code share one source of truth.

```typescript
export interface ResearchConnection {
  title: string;
  authorOrConcept: string;
  relevance: string;
}

export interface DimensionInsights {
  tendencies: string;
  situations: string;
  emotions: string;
  alignment: string;
}

export interface CoherenceReportPayload {
  headline: string;
  summary: string;
  dimensionInsights: DimensionInsights;
  reflectionPrompt: string;
  researchConnections: ResearchConnection[];
}
```

### `ReportState` (browser only, lives in `src/lib/generateReport.ts`)

```typescript
export type ReportState =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: CoherenceReportPayload }
  | { status: "fallback"; reason: "not_configured" | "llm_error" | "network" | "unknown" };
```

---

## TypeScript Build Configuration

The existing `tsconfig.app.json` only includes `src`. The `api/` directory contains Node.js serverless code and must not be included in the browser bundle compilation. The fix:

1. Create `tsconfig.api.json` targeting Node 18 (`lib: ["ES2022"]`, no `DOM`, `moduleResolution: "node16"` or `"bundler"`, `noEmit: true`), including only `["api"]`.
2. Add `{ "path": "./tsconfig.api.json" }` to the `references` array in `tsconfig.json`.
3. `tsc -b` (used by `npm run build`) will then type-check both trees.

> **Note on `allowImportingTsExtensions`:** The app tsconfig uses `allowImportingTsExtensions: true` (required because Vite handles transpilation). The api tsconfig must also set this if the api imports any `.ts` files directly, or use standard module extensions.

---

## Error Handling

| Scenario | Server behaviour | Client behaviour |
|---|---|---|
| Invalid POST body | 400 + `{ error, details }` | `reportState = fallback` |
| No API key | 503 + `{ error, reason: "not_configured" }` | `reportState = fallback` |
| LLM call throws | 502 + `{ error, reason: "llm_error" }` | `reportState = fallback` |
| LLM returns non-JSON | 502 + `{ error, reason: "llm_error" }` | `reportState = fallback` |
| Network timeout | — | `reportState = fallback` (catch branch) |
| `VITE_REPORT_ENDPOINT` blank | — | Defaults to `/api/generate-report` |
| Google Sheets fails | — | `submissionStatus = error` (independent of report) |

All fallback paths leave `ResultsView` intact and displayed (Req 4.1, 4.3).

---

## Testing Strategy

The testing strategy uses examples and integration tests for most acceptance criteria. Three acceptance criteria qualify for property-based testing.

### Unit / Example Tests

- Serverless handler: mock `fetch` to Gemini/OpenAI; assert HTTP status codes and response bodies for valid input, invalid body, missing API key, LLM failure, and malformed JSON.
- `fetchCoherenceReport`: mock `fetch`; assert `ReportState` values for each scenario.
- `buildAssessmentPayload`: assert existing tests continue to pass (regression).
- Prompt builder: assert the composed system prompt contains required Coherence keywords; assert the user message does not contain `contact.email`.
- `CoherenceReport` component: render with a fixture payload; assert headline, disclaimer, dimension accent classes, reflection prompt, and research list are all present.
- `ReportLoadingSkeleton`: assert it renders without errors and respects `prefers-reduced-motion`.

### Integration Tests

- `Assessment.tsx` capture-submit: mock both `submitAssessmentToSheets` and `fetchCoherenceReport`; assert both are called, `phase` becomes `"results"`, and `reportState` transitions from `loading` to the mocked value.
- Fallback rendering: mock `fetchCoherenceReport` to return `fallback`; assert `ResultsView` renders and `CoherenceReport` does not.



---

## File Map

| New / changed | Path | Purpose |
|---|---|---|
| New | `api/generate-report.ts` | Vercel serverless function |
| New | `tsconfig.api.json` | TypeScript config for `api/` |
| New | `src/types/report.ts` | Shared `CoherenceReportPayload` type |
| New | `src/lib/generateReport.ts` | Browser fetch utility + `ReportState` |
| New | `src/components/assessment/CoherenceReport.tsx` | Report display component |
| New | `src/components/assessment/ReportLoadingSkeleton.tsx` | Loading state component |
| Changed | `src/pages/Assessment.tsx` | Add `reportState`, parallel calls, results JSX |
| Changed | `tsconfig.json` | Add `api` tsconfig reference |
| Changed | `.env.example` | Add `GEMINI_API_KEY`, `OPENAI_API_KEY`, `VITE_REPORT_ENDPOINT` |
| Unchanged | `src/components/assessment/ResultsView.tsx` | Preserved as-is |
| Unchanged | `src/lib/submitAssessment.ts` | Preserved as-is |

---

## Correctness Properties

Three universal properties identified during prework, implemented with **fast-check** (TypeScript-native PBT library, compatible with Vitest), minimum 100 iterations each.

---

### Property 1: CORS and Content-Type header invariant

For any HTTP request body (valid, invalid, or arbitrary), the serverless handler always includes `Content-Type: application/json` and `Access-Control-Allow-Origin: *` on its response.

```typescript
// fast-check arbitrary: fc.record({ body: fc.anything() })
// For each generated body, call the handler and assert headers present.
```

**Validates: Requirements 1.11**

---

### Property 2: PII exclusion invariant

For any `AssessmentSubmissionPayload` with any email value (arbitrary string), the LLM prompt constructed by the handler never contains that email string.

```typescript
// fast-check arbitrary: fc.record({ email: fc.emailAddress(), ...rest: validPayloadArb })
// Build the prompt string; assert !prompt.includes(email)
```

**Validates: Requirements 1.12**

---

### Property 3: Render safety invariant

For any value of `ReportState` (all discriminant union members, with arbitrary `data` payloads for the `success` case), rendering the results area always produces a DOM tree that includes the `ResultsView` raw-answer section and never throws.

```typescript
// fast-check arbitrary: fc.oneof(
//   fc.constant({ status: "idle" }),
//   fc.constant({ status: "loading" }),
//   fc.constant({ status: "fallback", reason: "network" }),
//   fc.record({ status: fc.constant("success"), data: reportPayloadArb }),
// )
// Render <ResultsArea reportState={generated} ...mockProps /> and assert ResultsView present.
```

**Validates: Requirements 4.3**
