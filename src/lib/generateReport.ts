import type { CoherenceReportPayload } from "../types/report";
import type { AssessmentSubmissionPayload } from "./submitAssessment";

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
