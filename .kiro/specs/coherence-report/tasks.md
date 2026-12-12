# Implementation Plan

## Overview

Nine groups of tasks implementing the Coherence Report feature from shared types through the serverless function, browser client, React components, property-based tests, and final build verification. Tasks 1–2 are prerequisites; tasks 3–4 (server and client utilities) are independent of each other; tasks 5–7 (React integration and UI components) can begin once 3 and 4 are done; task 8 (PBT) requires 3–7; task 9 (build check) is the final gate.

## Tasks

- [x] 1. Shared type definitions and environment configuration
  - [x] 1.1 Create `src/types/report.ts` exporting `ResearchConnection`, `DimensionInsights`, and `CoherenceReportPayload` interfaces exactly as specified in the design Data Models section
    _Requirements: 1.9_
  - [x] 1.2 Update `.env.example` with `GEMINI_API_KEY=`, `OPENAI_API_KEY=`, and `VITE_REPORT_ENDPOINT=` entries, each with inline comments explaining purpose; note only one LLM key is needed
    _Requirements: 6.1, 6.2_

- [x] 2. TypeScript build configuration for `api/`
  - [x] 2.1 Create `tsconfig.api.json` at workspace root targeting ES2022, `lib: ["ES2022"]` (no DOM), `moduleResolution: "bundler"`, `allowImportingTsExtensions: true`, `noEmit: true`, `strict: true`, including only `["api"]`
    _Requirements: 6.3, 6.4_
  - [x] 2.2 Add `{ "path": "./tsconfig.api.json" }` to the `references` array in `tsconfig.json` so `tsc -b` type-checks both `src` and `api`
    _Requirements: 6.3_

- [x] 3. Serverless function — `api/generate-report.ts`
  - [x] 3.1 Scaffold `api/generate-report.ts` with Vercel-compatible handler signature; handle OPTIONS preflight with 204 and set CORS headers (`Access-Control-Allow-Origin: *`, `Access-Control-Allow-Methods: POST, OPTIONS`, `Access-Control-Allow-Headers: Content-Type`) on every response path
    _Requirements: 1.1, 1.11_
  - [x] 3.2 Add Zod `requestSchema` validating `submittedAt`, `contact.name`, `contact.email`, `contact.role`, and `responses` array (min 1 item); return HTTP 400 with error details when validation fails
    _Requirements: 1.1, 1.2_
  - [x] 3.3 Add Zod `reportPayloadSchema` matching `CoherenceReportPayload`; used in task 3.8 to validate LLM output
    _Requirements: 1.9_
  - [x] 3.4 Implement `buildSystemPrompt()`: pure function returning the fixed system prompt embedding the full Coherence framework context, voice rules (calm, philosophical, second person, no scores, no diagnostic language, no marketing superlatives, report called "reflective synthesis"), research instruction (at least two established concepts, explicit note Coherence is an emerging framework), and JSON-only output instruction
    _Requirements: 1.5, 1.6, 1.8, 5.1, 5.2, 5.3, 5.4_
  - [x] 3.5 Implement `buildUserPrompt(name, role, responses)`: pure function formatting the personalised user message; prepend organisational lens sentence when `role === "company"`; function signature must never accept or use the email value
    _Requirements: 1.7, 1.12, 5.5_
  - [x] 3.6 Implement `callGemini(systemPrompt, userPrompt)`: calls Gemini REST API with `GEMINI_API_KEY`, `gemini-2.0-flash` model, JSON response MIME type; returns raw response text string
    _Requirements: 1.3_
  - [x] 3.7 Implement `callOpenAI(systemPrompt, userPrompt)`: calls OpenAI Chat Completions API with `OPENAI_API_KEY`, `gpt-4o-mini` model, `response_format: { type: "json_object" }`; returns raw response text string
    _Requirements: 1.3_
  - [x] 3.8 Wire the handler: check `GEMINI_API_KEY` first then `OPENAI_API_KEY`; return HTTP 503 `{ error: "report_unavailable", reason: "not_configured" }` if neither set; wrap LLM call in try/catch and parse with `reportPayloadSchema.safeParse`; return HTTP 502 `{ error: "report_unavailable", reason: "llm_error" }` on exception or parse failure; return HTTP 200 with validated payload on success
    _Requirements: 1.3, 1.4, 1.10_
  - [x] 3.9 Code-review verification: confirm `contact.email` is not present in `buildUserPrompt` parameters or in strings passed to `callGemini`/`callOpenAI`; email is received by the handler only for schema validation and is not forwarded
    _Requirements: 1.12_

- [x] 4. Browser-side fetch utility — `src/lib/generateReport.ts`
  - [x] 4.1 Define and export the `ReportState` discriminated union type (`idle | loading | success | fallback`) in `src/lib/generateReport.ts`; import `CoherenceReportPayload` from `src/types/report.ts`
    _Requirements: 2.5_
  - [x] 4.2 Implement and export `fetchCoherenceReport(payload: AssessmentSubmissionPayload): Promise<ReportState>`: reads endpoint from `import.meta.env.VITE_REPORT_ENDPOINT` defaulting to `/api/generate-report`; POSTs with `Content-Type: application/json`; returns `{ status: "success", data }` on 2xx; returns `{ status: "fallback", reason }` on non-2xx (extracting `reason` from response JSON) or on network error
    _Requirements: 2.4, 6.2_

- [x] 5. `Assessment.tsx` — state changes and parallel dispatch
  - [x] 5.1 Import `fetchCoherenceReport` and `ReportState`; add `reportState` state variable initialised to `{ status: "idle" }`; add `contact` state variable (`AssessmentContact | null`) so it is accessible during the results phase
    _Requirements: 2.5_
  - [x] 5.2 Replace `handleCaptureSubmit` with the parallel implementation: set `submissionStatus("saving")`, `reportState({ status: "loading" })`, `setContact(contact)`, and `setPhase("results")` before the await; then `Promise.all([submitAssessmentToSheets(...), fetchCoherenceReport(payload)])` and update both status variables from results
    _Requirements: 2.1, 2.2_
  - [x] 5.3 Reset `reportState` to `{ status: "idle" }` and `contact` to `null` inside `handleRestart`
    _Requirements: 2.5_
  - [x] 5.4 Update the results phase JSX: render `ReportLoadingSkeleton` when loading; render `CoherenceReport` when success; render fallback notice when fallback; always render `ResultsView` below, wrapping it in a `<details>` summary "Your responses" only when the report succeeded
    _Requirements: 2.3, 3.1, 3.8, 4.1, 4.2, 4.4_

- [x] 6. `ReportLoadingSkeleton` component — `src/components/assessment/ReportLoadingSkeleton.tsx`
  - [x] 6.1 Create `ReportLoadingSkeleton`: render three `animate-pulse bg-charcoal/10` rounded rectangles (one at ~h-7 for headline, two at ~h-4 for body rows); use `usePrefersReducedMotion` and suppress the animation class when motion is reduced
    _Requirements: 2.3_

- [x] 7. `CoherenceReport` component — `src/components/assessment/CoherenceReport.tsx`
  - [x] 7.1 Create component with props `{ report: CoherenceReportPayload, contactName: string }`; render badge "Reflective Synthesis" (`border-charcoal/20 text-muted`), headline as `<h3>` with `font-heading text-2xl font-semibold text-charcoal`, and disclaimer paragraph with `font-body text-sm text-muted`
    _Requirements: 3.2, 3.7_
  - [x] 7.2 Render `report.summary` as `<p>` with `font-body text-base leading-7 text-charcoal` below the headline block
    _Requirements: 3.3_
  - [x] 7.3 Render three dimension insight blocks in a responsive grid (`grid-cols-1 sm:grid-cols-3`): each block uses `border-l-4` with accent colour (`border-tendency`, `border-situation`, `border-emotion`), coloured label (`text-tendency`, `text-situation`, `text-emotion`) in `font-heading text-sm font-semibold`, and insight text in `font-body text-sm text-charcoal`
    _Requirements: 3.3, 3.4_
  - [x] 7.4 Render `report.dimensionInsights.alignment` inside a `rounded-lg border border-charcoal/20 bg-ivory p-4` block labelled "Alignment" in `font-heading text-sm font-semibold text-charcoal`
    _Requirements: 3.3_
  - [x] 7.5 Render `report.reflectionPrompt` with `border-l-4 border-muted pl-4 font-body italic text-base text-charcoal leading-7`; add accessible label "A question to sit with" in `font-body text-xs text-muted uppercase tracking-wide` above it
    _Requirements: 3.5_
  - [x] 7.6 Render `report.researchConnections` as an ordered list below heading "Related Research & Perspectives"; each item shows `title` in `font-heading text-sm font-semibold`, `authorOrConcept` in `font-body text-xs text-muted`, `relevance` in `font-body text-sm text-charcoal`; separate from reflective content with `border-t border-charcoal/10 mt-6 pt-5`
    _Requirements: 3.6_

- [x] 8. Property-based tests
  - [x] 8.1 Write property test for the CORS and Content-Type header invariant (Property 1): for any arbitrary request body the handler always responds with `Content-Type: application/json` and `Access-Control-Allow-Origin: *`; use `fc.anything()` for the body; minimum 100 runs
    _Requirements: 1.11_
  - [x] 8.2 Write property test for the PII exclusion invariant (Property 2): for any arbitrary email string the string from `buildUserPrompt` never contains that email; use `fc.emailAddress()` for the email; minimum 100 runs
    _Requirements: 1.12_
  - [x] 8.3 Write property test for the render safety invariant (Property 3): for any `ReportState` value (all union members, with arbitrary `CoherenceReportPayload` for success) rendering the results area always mounts `ResultsView` and never throws; use `fc.oneof` over all union members; minimum 100 runs
    _Requirements: 4.3_

- [x] 9. Build verification
  - [x] 9.1 Run `npx tsc -b` and confirm zero TypeScript errors across both `tsconfig.app.json` and `tsconfig.api.json`; fix any type errors found
    _Requirements: 6.3_
  - [x] 9.2 Run `npm run build` (`tsc -b && vite build`) and confirm zero build errors; verify `api/` does not appear in Vite bundle output
    _Requirements: 6.4, 6.5_

## Notes

- `ResultsView` and `submitAssessment.ts` are intentionally unchanged. All new behaviour layers on top of them.
- The property-based tests (task 8) require `fast-check` as a dev dependency. Install it before writing the test files: `npm install --save-dev fast-check`.
- `tsconfig.api.json` uses `moduleResolution: "bundler"` to stay consistent with the app config and avoid import-resolution drift. If Vercel's build pipeline requires `"node16"`, update that field and re-run `tsc -b`.
- The `contact` state variable added in task 5.1 is needed because `Assessment.tsx` currently does not persist the submitted contact beyond `handleCaptureSubmit`. It must be in state to pass `contactName` to `CoherenceReport` during the results render.

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "1.2"] },
    { "id": 1, "tasks": ["2.1", "2.2"] },
    { "id": 2, "tasks": ["3.1", "3.2", "3.3", "4.1"] },
    { "id": 3, "tasks": ["3.4", "3.5", "4.2"] },
    { "id": 4, "tasks": ["3.6", "3.7"] },
    { "id": 5, "tasks": ["3.8", "3.9"] },
    { "id": 6, "tasks": ["5.1", "6.1", "7.1"] },
    { "id": 7, "tasks": ["5.2", "7.2", "7.3", "7.4", "7.5", "7.6"] },
    { "id": 8, "tasks": ["5.3", "5.4"] },
    { "id": 9, "tasks": ["8.1", "8.2", "8.3"] },
    { "id": 10, "tasks": ["9.1", "9.2"] }
  ]
}
```
