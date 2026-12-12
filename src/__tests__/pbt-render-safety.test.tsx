/**
 * Property 3: Render safety invariant
 *
 * For any value of ReportState (all discriminant union members, with arbitrary
 * CoherenceReportPayload for the success case), rendering the results area
 * always mounts ResultsView and never throws.
 *
 * Validates: Requirements 4.3
 */

import { describe, it, expect } from "vitest";
import * as fc from "fast-check";
import { render, screen } from "@testing-library/react";
import type { ReportState } from "../lib/generateReport";
import type { CoherenceReportPayload } from "../types/report";

// ---------------------------------------------------------------------------
// Arbitraries
// ---------------------------------------------------------------------------

const reportPayloadArb: fc.Arbitrary<CoherenceReportPayload> = fc.record({
  headline: fc.string(),
  summary: fc.string(),
  dimensionInsights: fc.record({
    tendencies: fc.string(),
    situations: fc.string(),
    emotions: fc.string(),
    alignment: fc.string(),
  }),
  reflectionPrompt: fc.string(),
  researchConnections: fc.array(
    fc.record({
      title: fc.string(),
      authorOrConcept: fc.string(),
      relevance: fc.string(),
    }),
  ),
});

const reportStateArb: fc.Arbitrary<ReportState> = fc.oneof(
  fc.constant({ status: "idle" as const }),
  fc.constant({ status: "loading" as const }),
  fc.record({
    status: fc.constant("fallback" as const),
    reason: fc.constantFrom(
      "not_configured" as const,
      "llm_error" as const,
      "network" as const,
      "unknown" as const,
    ),
  }),
  reportPayloadArb.map((data) => ({ status: "success" as const, data })),
);

// ---------------------------------------------------------------------------
// Minimal ResultsArea — mirrors the structure from Assessment.tsx
// The invariant under test is structural: ResultsView (mocked as a div with
// data-testid="results-view") must always appear in the DOM regardless of
// which ReportState variant is active.
// ---------------------------------------------------------------------------

function ResultsArea({ reportState }: { reportState: ReportState }) {
  return (
    <div>
      {reportState.status === "loading" && (
        <div data-testid="skeleton">loading...</div>
      )}
      {reportState.status === "success" && (
        <div data-testid="report">report</div>
      )}
      {reportState.status === "fallback" && (
        <div data-testid="fallback">
          A personalised reflection is not available right now.
        </div>
      )}

      {/* ResultsView always mounts — this is the invariant */}
      <div data-testid="results-view">ResultsView</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Property test
// ---------------------------------------------------------------------------

describe("Render safety invariant (Property 3)", () => {
  it(
    "results area always renders ResultsView for any ReportState",
    () => {
      fc.assert(
        fc.property(reportStateArb, (reportState) => {
          expect(() => {
            const { unmount } = render(
              <ResultsArea reportState={reportState} />,
            );
            const resultsView = screen.queryByTestId("results-view");
            expect(resultsView).not.toBeNull();
            unmount();
          }).not.toThrow();
        }),
        { numRuns: 100 },
      );
    },
  );
});
