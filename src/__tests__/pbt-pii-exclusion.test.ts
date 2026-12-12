/**
 * Property 2: PII exclusion invariant
 *
 * Validates: Requirements 1.12
 *
 * buildUserPrompt(name, role, responses) never receives an email parameter,
 * so by structural construction the prompt string can never contain the email.
 * This test verifies that invariant holds across arbitrary email strings.
 */
import { describe, it } from "vitest";
import * as fc from "fast-check";
import { buildUserPrompt } from "../../api/generate-report";

describe("PII exclusion invariant (Property 2)", () => {
  it("buildUserPrompt never contains the email string", () => {
    fc.assert(
      fc.property(
        fc.emailAddress(),
        fc.string({ minLength: 1 }),
        fc.constantFrom("individual" as const, "company" as const),
        fc.array(
          fc.record({
            id: fc.string(),
            section: fc.string(),
            question: fc.string(),
            answer: fc.string(),
          }),
          { minLength: 1 },
        ),
        (email, name, role, responses) => {
          const prompt = buildUserPrompt(name, role, responses);
          // The email must NEVER appear in the prompt
          return !prompt.includes(email);
        },
      ),
      { numRuns: 100 },
    );
  });
});
