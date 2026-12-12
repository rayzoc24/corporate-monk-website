import { useState, type FormEvent } from "react";
import { z } from "zod";
import type { AssessmentContact, AudienceRole } from "../../lib/submitAssessment";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  role: z.enum(["individual", "company"]),
});

interface LeadCaptureFormProps {
  onSubmit: (contact: AssessmentContact) => void;
  isSubmitting: boolean;
}

export function LeadCaptureForm({ onSubmit, isSubmitting }: LeadCaptureFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<AudienceRole>("individual");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactSchema.safeParse({ name, email, role });
    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0],
        email: fieldErrors.email?.[0],
      });
      return;
    }

    setErrors({});
    onSubmit(parsed.data);
  }

  return (
    <form className="space-y-6" noValidate onSubmit={handleSubmit}>
      <div>
        <span className="inline-flex min-h-7 items-center rounded-full border border-charcoal/20 px-3 py-0.5 font-body text-xs font-medium text-muted">
          Almost done
        </span>
        <h3 className="mt-3 font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
          Enter your details to view your responses
        </h3>
        <p className="mt-2 font-body text-base leading-7 text-muted">
          Share your name and email so we can link your responses and send you updates on
          Coherence and the upcoming book.
        </p>
      </div>

      <fieldset className="space-y-2">
        <legend className="font-body text-sm font-medium text-charcoal">
          I am exploring as
        </legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <button
            aria-pressed={role === "individual"}
            className={`min-h-12 rounded-md border px-4 py-2.5 text-left font-body text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal ${
              role === "individual"
                ? "border-charcoal bg-charcoal text-ivory"
                : "border-charcoal/25 bg-ivory text-charcoal hover:border-charcoal/50"
            }`}
            onClick={() => setRole("individual")}
            type="button"
          >
            <span className="block font-medium">Individual</span>
            <span
              className={`block text-xs ${
                role === "individual" ? "text-ivory/80" : "text-muted"
              }`}
            >
              Exploring personal coherence &amp; alignment
            </span>
          </button>

          <button
            aria-pressed={role === "company"}
            className={`min-h-12 rounded-md border px-4 py-2.5 text-left font-body text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal ${
              role === "company"
                ? "border-charcoal bg-charcoal text-ivory"
                : "border-charcoal/25 bg-ivory text-charcoal hover:border-charcoal/50"
            }`}
            onClick={() => setRole("company")}
            type="button"
          >
            <span className="block font-medium">Company / Organisation</span>
            <span
              className={`block text-xs ${
                role === "company" ? "text-ivory/80" : "text-muted"
              }`}
            >
              Exploring team &amp; culture alignment
            </span>
          </button>
        </div>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block font-body text-sm font-medium text-charcoal" htmlFor="capture-name">
            Name
          </label>
          <input
            autoComplete="name"
            className="mt-1.5 w-full rounded-md border border-charcoal/25 bg-ivory px-3.5 py-2.5 font-body text-sm text-charcoal placeholder:text-muted/70 focus:border-charcoal focus:outline-none"
            id="capture-name"
            name="name"
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            required
            type="text"
            value={name}
          />
          {errors.name && (
            <p className="mt-1 font-body text-xs text-red-700" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label className="block font-body text-sm font-medium text-charcoal" htmlFor="capture-email">
            Email
          </label>
          <input
            autoComplete="email"
            className="mt-1.5 w-full rounded-md border border-charcoal/25 bg-ivory px-3.5 py-2.5 font-body text-sm text-charcoal placeholder:text-muted/70 focus:border-charcoal focus:outline-none"
            id="capture-email"
            name="email"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            required
            type="email"
            value={email}
          />
          {errors.email && (
            <p className="mt-1 font-body text-xs text-red-700" role="alert">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <button
        className="inline-flex min-h-12 items-center justify-center rounded-md bg-charcoal px-6 font-body text-sm font-medium text-ivory transition-colors hover:bg-charcoal/90 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
        disabled={isSubmitting}
        type="submit"
      >
        {isSubmitting ? "Saving..." : "View my responses"}
      </button>
    </form>
  );
}
