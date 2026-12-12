/**
 * Property-Based Test: CORS and Content-Type header invariant (Property 1)
 *
 * For any HTTP request body (valid, invalid, or arbitrary), the serverless
 * handler always responds with:
 *   - Content-Type: application/json
 *   - Access-Control-Allow-Origin: *
 *
 * Validates: Requirements 1.11
 *
 * Strategy: set no API keys so the handler short-circuits at the 503 path,
 * which is reached only after CORS headers are applied. This avoids real
 * LLM calls while still exercising every code path that sets headers.
 */

import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import * as fc from "fast-check";
import type { VercelRequest, VercelResponse } from "@vercel/node";

// ---------------------------------------------------------------------------
// Mock factory helpers
// ---------------------------------------------------------------------------

type HeaderMap = Record<string, string>;

function makeMockRes(): VercelResponse & { _headers: HeaderMap; _statusCode: number } {
  const headers: HeaderMap = {};
  let statusCode = 200;

  const res = {
    _headers: headers,
    _statusCode: statusCode,
    setHeader(key: string, value: string) {
      headers[key] = value;
      return res;
    },
    getHeader(key: string) {
      return headers[key];
    },
    status(code: number) {
      statusCode = code;
      res._statusCode = code;
      return res;
    },
    json(_body: unknown) {
      return res;
    },
    end() {
      return res;
    },
    send(_body: unknown) {
      return res;
    },
  } as unknown as VercelResponse & { _headers: HeaderMap; _statusCode: number };

  return res;
}

function makeMockReq(body: unknown, method = "POST"): VercelRequest {
  return {
    method,
    body,
    headers: { "content-type": "application/json" },
  } as unknown as VercelRequest;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("Property 1 — CORS and Content-Type header invariant", () => {
  const originalGeminiKey = process.env.GEMINI_API_KEY;
  const originalOpenAIKey = process.env.OPENAI_API_KEY;

  beforeEach(() => {
    // Ensure no real API keys so the handler returns 503 without calling LLMs
    delete process.env.GEMINI_API_KEY;
    delete process.env.OPENAI_API_KEY;
  });

  afterEach(() => {
    // Restore original env
    if (originalGeminiKey !== undefined) {
      process.env.GEMINI_API_KEY = originalGeminiKey;
    } else {
      delete process.env.GEMINI_API_KEY;
    }
    if (originalOpenAIKey !== undefined) {
      process.env.OPENAI_API_KEY = originalOpenAIKey;
    } else {
      delete process.env.OPENAI_API_KEY;
    }
    vi.restoreAllMocks();
  });

  it(
    "always sets Content-Type: application/json and Access-Control-Allow-Origin: * for any POST body",
    async () => {
      // Lazy-import handler inside the test so env manipulation above takes effect
      const { default: handler } = await import("../../api/generate-report.ts");

      await fc.assert(
        fc.asyncProperty(
          // Any JSON-serialisable value as the body, including objects, arrays,
          // primitives, null — mirrors what an HTTP client might send.
          fc.anything(),
          async (arbitraryBody) => {
            const req = makeMockReq(arbitraryBody);
            const res = makeMockRes();

            await handler(req, res);

            expect(res._headers["Content-Type"]).toBe("application/json");
            expect(res._headers["Access-Control-Allow-Origin"]).toBe("*");
          },
        ),
        { numRuns: 100 },
      );
    },
  );

  it(
    "always sets CORS headers even for OPTIONS preflight requests",
    async () => {
      const { default: handler } = await import("../../api/generate-report.ts");

      const req = makeMockReq(null, "OPTIONS");
      const res = makeMockRes();

      await handler(req, res);

      // OPTIONS returns 204 but headers must still be set (Req 1.11)
      expect(res._headers["Access-Control-Allow-Origin"]).toBe("*");
      expect(res._headers["Access-Control-Allow-Methods"]).toContain("POST");
    },
  );

  it(
    "always sets CORS headers for structurally invalid bodies (400 path)",
    async () => {
      const { default: handler } = await import("../../api/generate-report.ts");

      await fc.assert(
        fc.asyncProperty(
          // Bodies that are definitely NOT valid request objects: primitives and null
          fc.oneof(
            fc.integer(),
            fc.string(),
            fc.boolean(),
            fc.constant(null),
          ),
          async (invalidBody) => {
            const req = makeMockReq(invalidBody);
            const res = makeMockRes();

            await handler(req, res);

            expect(res._headers["Content-Type"]).toBe("application/json");
            expect(res._headers["Access-Control-Allow-Origin"]).toBe("*");
          },
        ),
        { numRuns: 100 },
      );
    },
  );
});
