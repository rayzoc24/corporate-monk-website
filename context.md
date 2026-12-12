# COHERENCE: Project Context

> Read this file fully before writing any code. It is the source of truth for the project. If a request conflicts with this file, ask before proceeding.

---

## 1. What this project is

COHERENCE is an early-stage venture exploring how human experience emerges from the interaction of three dimensions:

- **Tendencies**: who we are (inclinations, values, beliefs, preferences)
- **Situations**: what we encounter (circumstances, environments, events)
- **Emotions**: what we experience (responses arising when tendencies meet situations)

These interact continuously, not in a straight line. **Coherence** is the degree of alignment between a person's tendencies, values, emotions and actions, especially as situations change.

Two extra layers:

- **Consciousness**: the observer. Awareness can change how someone responds instead of just reacting.
- **Karma**: the expression of the interaction through action.

**Central question:** "Why are we where we are?" and "Are we where we want to be?"

**Tagline:** "Understand yourself. Understand your environment. Discover your coherence."
**Philosophical line:** "The journey of our tendencies through situations to meet our emotions."

**Strongest practical idea:** individual-organisation coherence, which compares *why I joined* (initial attraction) with *how I feel now* (present experience).

The idea belongs to the founder (the developer's father). The developer builds the website and the assessment prototype.

---

## 2. Hard rules (never break these)

1. **No false claims.** Do not claim scientific validation, proven results, clients, partnerships, institutional affiliations or testimonials.
2. **No invented people.** No made-up founders, team members, credentials or achievements.
3. **No invented contact details.** No fake email addresses or social accounts. Use clearly marked placeholders.
4. **Label everything honestly:** the framework and assessment are "Under Development". The three coherence states are "conceptual states, not validated psychological classifications".
5. **No personality scores, type labels or "coherence score".** Results show the user's own answers only.
6. **No decorative buttons.** Every button and link must do something real.
7. **Forms must be honest.** If no backend is configured, the form shows a visible "Demo mode, submissions are not saved" notice and must not pretend to save.
8. **Avoid marketing clichés:** "Unlock your full potential", "Revolutionise human behaviour", "The future of psychology".
9. **Do not overload the homepage with philosophy terms** (Karma, Consciousness belong mainly on Philosophy and Framework pages).

---

## 3. Audience and tone

- **Primary audience (v1):** curious individuals, students and early-career people; secondary: HR professionals, researchers, early collaborators.
- **Voice:** thought-provoking, curious, human-centred, research-oriented, clear, philosophical without being abstract, confident without exaggeration.
- Keep paragraphs short. Prefer concrete examples over abstract phrases.

---

## 4. Tech stack

- Vite + React + TypeScript
- Tailwind CSS
- Framer Motion (purposeful animation only)
- Lucide React (icons)
- React Router (`react-router-dom`)
- `react-hook-form` + `zod` for form validation
- Formspree (or similar free service) for form submission once configured; demo mode until then
- Hosting target: Vercel or Netlify (free tier)

Use semantic HTML, accessible navigation, `alt` text on all images, and keyboard-friendly interactions.

---

## 5. Design system

### Colours (define as Tailwind tokens; never hard-code)

| Token | Hex | Use |
|---|---|---|
| `ivory` | `#F7F5F0` | Primary background |
| `charcoal` | `#242424` | Primary text |
| `muted` | `#747474` | Secondary text |
| `tendency` (blue) | `#7895B8` | Tendencies |
| `situation` (ochre) | `#C49A59` | Situations |
| `emotion` (rose) | `#C98C99` | Emotions |

**Colour mapping is fixed across the whole site:** blue = Tendencies, ochre = Situations, rose = Emotions. Never swap them.

### Typography

- Headings: **Manrope** (or Space Grotesk)
- Body: **Inter** (or DM Sans)
- Quotes and philosophical lines: **Playfair Display**

### Visual language

- Organic, interconnected shapes; three-petal symbolism; circular diagrams; fine flowing lines
- Lots of whitespace, editorial layouts, strong type hierarchy
- **Avoid:** stock office photos, robots, purple/neon gradients, heavy glassmorphism, decorative clutter
- Animation: subtle. Use it mainly for the relationship diagram, the framework diagram, and light scroll reveals. Do **not** fade-in every element. Respect `prefers-reduced-motion`.

---

## 6. Image assets

Illustrations are watercolour-style botanical art on ivory, using the three accent colours. Place them in `src/assets/images/` (convert to WebP, hero under ~200 KB):

| File | Purpose |
|---|---|
| `hero.webp` | Homepage hero: three overlapping petals with flowing loops; empty space on the left for text |
| `flower.webp` | Three-petal flower: Philosophy page, KARMA book section, possible logo mark |
| `icon-tendencies.webp` | Blue seed/bud form: Tendencies card |
| `icon-situations.webp` | Ochre layered terrain form: Situations card |
| `icon-emotions.webp` | Rose flowing ripple form: Emotions card |

Notes:
- On mobile the hero must not place text over the petals. Stack the text above the image or crop the image.
- Do not show the hero and the flower on the same screen.
- Every image needs meaningful `alt` text.
- The relationship diagram and framework diagram are built in **SVG + Framer Motion**, not images.

---

## 7. Site structure and routes

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Curiosity, introduction to three dimensions, relationship diagram, central question |
| `/philosophy` | The Philosophy | Intellectual foundation, consciousness, Karma, book |
| `/framework` | The Framework | Five components (interactive), three conceptual states |
| `/applications` | Applications | Self-awareness, individual-organisation coherence, organisational development |
| `/assessment` | Assessment | Explains the assessment and hosts the demo test |
| `/research` | Research | Research areas, roadmap, call for collaborators |
| `/about` | About | Early-stage initiative; expandable team section |
| `/contact` | Contact | Enquiry form, early-access registration |

Global: sticky minimal nav (logo COHERENCE, Home, The Philosophy, The Framework, Applications, Research, About, Contact), a prominent "Explore Coherence" CTA, a mobile menu, and a footer.

*(Optional, decide with the founder: merge Philosophy, Applications and About into fewer pages to reduce length. Build the 8 routes as briefed unless told otherwise.)*

---

## 8. Page content guide

### Home
1. **Hero:** headline "Why are we where we are?" Supporting text: "Every individual carries a unique set of tendencies. Every situation challenges them differently. Every experience evokes emotions. Coherence explores the relationship between these dimensions to understand how we experience, interpret and respond to the world around us." CTAs: **Explore the Framework** (primary), **Discover Coherence** (secondary).
2. **What is Coherence?** Heading: "Understanding the connections that shape us." Coherence is the degree of alignment between an individual's inherent tendencies, personal values, emotional responses and actions, particularly when interacting with changing situations.
3. **Three dimension cards** (interactive, stacked on mobile):
   - Tendencies: "Who we are." Examples: creativity, responsibility, fairness, independence, learning, leadership.
   - Situations: "What we encounter." Examples: success and failure, recognition and criticism, conflict and cooperation, uncertainty and change, responsibility and authority.
   - Emotions: "What we experience." Examples: satisfaction, frustration, belonging, disappointment, motivation, insecurity.
4. **Relationship diagram:** "Three dimensions. One continuous human experience." Animated SVG showing Tendencies, Situations and Emotions with feedback connections between **all three** (not a straight line). COHERENCE sits at the centre.
5. **Central question:** "Are we where we want to be?" Explain the gap between initial expectations and present experience. CTA: **Explore Individual-Organisation Coherence**.

### Philosophy
Sections: why people respond differently to the same situation; what tendencies are; how situations influence behaviour; why emotions matter; consciousness and self-awareness; coherence beyond satisfaction. Model: Tendencies + Situations + Emotions → Conscious Awareness → Action. Introduce the proposed book **"KARMA: The Flower with Three Petals"** (three petals = Tendencies, Situations, Emotions; the centre = consciousness; karma = expression through action). Use `flower.webp`. Label the book as "proposed".

### Framework
Heading: "Understanding the individual in context." Interactive diagram of five components; clicking one reveals explanation, examples and relationships:
1. Tendencies (the individual)
2. Situations (the environment)
3. Emotions (the experience)
4. Consciousness (the observer)
5. Karma (the expression)

Three conceptual states (with a visible note: *conceptual states, not validated psychological classifications*):
- **Aligned Coherence:** inclinations and present experience broadly aligned
- **Conscious Coherence:** a mismatch is recognised and the person consciously chooses a response
- **Unresolved Incoherence:** a persistent conflict remains unresolved

### Applications
A. Individual self-awareness. B. Individual-organisation coherence: *Initial attraction (Why I came)* vs *Present experience (How I feel now)*, with the guiding questions. C. Organisational development: engagement, culture, leadership development, team dynamics, workplace relationships, alignment. State clearly that Coherence is meant to **complement, not replace**, established assessment methods.

### Assessment
Heading: "Discover the patterns behind your responses." Badge: **Under Development**. Explain four components: preferred attention, situational responses, emotional responses, reflection. Host the demo test (section 9). CTA: **Join the Early Access Community** with a registration form (name, email, area of interest, individual or organisational participation, consent checkbox, privacy note).

### Research
Heading: "An evolving framework. An ongoing exploration." Research areas (tendencies, situational influence, emotional responses, self-awareness, individual-organisation alignment, assessment design and validation). Five-phase roadmap: Concept Development, Assessment Design, Pilot Research, Validation, Application. Invitation to researchers, psychology enthusiasts, students, HR professionals, organisational leaders and early collaborators.

### About
Early-stage initiative built on curiosity and research. Copy: "We believe that understanding people requires looking beyond isolated behaviours, personality labels and surface-level experiences. People are shaped by their inclinations, challenged by their circumstances and moved by their emotions. Coherence is an attempt to understand the relationships between these dimensions and explore how this understanding can create more meaningful interactions between individuals and their environments." Include an expandable, data-driven team section that is empty or shows "Team introductions coming soon". Do not invent people.

### Contact
Minimal page. Enquiry types: general, research collaboration, organisational, early access. Form with validation (name, email, enquiry type, message, consent). No invented email or social accounts.

---

## 9. Assessment (demo test)

**Status:** The founder has not finalised the questions. Build the *engine* now, with demo questions. The questions must be editable without changing code.

### Principles
- Page banner: **"Demo questions. Assessment under development."**
- No score, no personality label, no coherence score.
- Results screen shows the user's own answers grouped by section, plus the expectation-vs-experience comparison where applicable.
- Process in the browser only. Do not store responses unless a backend, consent checkbox and privacy note are added.
- Show progress, allow going back, and allow skipping optional questions.

### Question data (single source of truth)

Questions live in `src/data/questions.json`, never inside components. Later the loader can be swapped for a published Google Sheet (CSV) so the founder can edit questions himself.

```ts
export type QuestionType = "single" | "scale" | "text";

export type Section =
  | "tendencies"
  | "situations"
  | "emotions"
  | "organisation"
  | "reflection";

export interface Question {
  id: string;            // e.g. "q01"
  section: Section;
  type: QuestionType;
  text: string;
  options?: string[];    // for "single"
  scaleLabels?: [string, string]; // for "scale" (low, high)
  optional?: boolean;
  track?: "all" | "student" | "working"; // future: two tracks
}
```

### Sections (match the founder's questionnaire)
1. Preferred Tendencies: Who am I?
2. Situational Responses: What do I do?
3. Emotional Responses: What do I feel?
4. Individual-Organisation Coherence: Why did I come, and how do I feel now?
5. Consciousness and Reflection: How do I understand and respond?

### Demo set (about 10 to 12 questions, placeholders only)

- q01 (tendencies, single): When given complete freedom to choose a project, what attracts you most? Creating something new / Solving a difficult problem / Working with people / Building something stable and reliable
- q02 (tendencies, single): What motivates you most? Purpose and contribution / Recognition and achievement / Independence and freedom / Security and stability
- q03 (tendencies, single): Which principle would be hardest for you to compromise? Fairness / Honesty / Personal independence / Commitment to others
- q04 (situations, single): Your manager publicly criticises your work. What are you most likely to do? Examine the criticism and its merit / Defend my position immediately / Feel hurt but remain silent / Seek a private conversation later
- q05 (situations, single): Your contribution goes unnoticed despite considerable effort. Continue because the work matters / Seek recognition and feedback / Feel disappointed and reduce my effort / Discuss it with my manager
- q06 (situations, single): An organisation introduces a change that conflicts with your preferred way of working. Adapt and explore its benefits / Question the reasoning / Continue working my way / Discuss the impact with decision-makers
- q07 (emotions, single): When your ideas are repeatedly ignored, what do you feel most? Frustration / Insecurity / Disengagement / Determination
- q08 (emotions, single): When you are part of a supportive team, what do you feel most? Belonging / Trust / Comfort / Motivation
- q09 (organisation, single): What primarily attracted you to your current organisation or course? Purpose and values / Career growth / Compensation / Work environment / Security / Learning opportunities
- q10 (organisation, scale): How well does your present experience match that initial attraction? (1 = Not at all, 5 = Completely)
- q11 (reflection, text, optional): Can you recall a time your personal values conflicted with expectations around you?
- q12 (reflection, text, optional): "I believe I am where I am today because..."

*(These are demo placeholders adapted from the founder's draft. The final questions will be supplied by the founder.)*

### Known issues with the full draft (for later revision, not for v1)
- 45 questions is too long for a website; plan a short version of 12 to 15 questions.
- Several sections assume the person is employed; a student track is needed.
- Section 3 mixes emotions with coping behaviours; options should be pure emotions.
- "Why I came" and "How it is now" use different option sets, so they cannot be compared directly; reuse the same factors in both.
- Some options have an obviously "right" answer, which invites socially desirable responses.

---

## 10. Forms

Two forms: **Early-access registration** and **Contact**.

- Validate with `react-hook-form` + `zod` (required fields, valid email, length limits, consent checkbox).
- States: idle, submitting (loading), success, error.
- Submission goes to an endpoint set by `VITE_FORM_ENDPOINT`. If it is not set, show a visible **Demo mode** notice and do not claim data was saved.
- Show consent and privacy messaging: what is collected, why, and that it is used only to contact the person about Coherence.

---

## 11. Code architecture

```
src/
  assets/images/
  components/
    layout/      (Navbar, Footer, MobileMenu, Container, Section)
    ui/          (Button, Card, Badge, Input, Textarea, Select, Checkbox)
    diagrams/    (RelationshipDiagram, FrameworkDiagram)
    home/        (Hero, DimensionCards, CentralQuestion)
    assessment/  (QuestionCard, ProgressBar, ResultsView)
    forms/       (EarlyAccessForm, ContactForm)
  data/
    questions.json
    content.ts   (copy, roadmap, framework components)
  pages/         (Home, Philosophy, Framework, Applications, Assessment, Research, About, Contact)
  hooks/
  lib/           (validation schemas)
  App.tsx
  main.tsx
```

Rules: reusable components, typed props, no giant files, copy kept in data files where practical, no unused dependencies.

---

## 12. SEO, accessibility, performance

- Per-page `<title>` and meta description; Open Graph tags; a favicon (flower mark).
- Semantic landmarks (`header`, `nav`, `main`, `footer`), one `h1` per page, logical heading order.
- Visible focus states, keyboard-operable diagrams and menus, colour contrast checked against ivory.
- Lazy-load images below the fold; WebP images; no horizontal overflow on mobile; touch targets at least 44px.
- Loading and error states for forms and for the question loader.

---

## 13. Build order

1. Project setup and design tokens (colours, fonts, spacing)
2. Layout: navbar, mobile menu, footer
3. Home page (without the diagram first)
4. Relationship diagram, then Framework diagram
5. Philosophy and Framework pages
6. Applications, Research, About pages
7. Assessment engine with demo questions, then the results view
8. Forms (validation, then submission and demo mode)
9. Mobile responsiveness pass
10. SEO, accessibility, performance, and a navigation test

Work **one component or page at a time**. After each step, run the app and check it on mobile width before continuing.

---

## 14. Instructions for the AI coding assistant

- Read this whole file first.
- Make small, reviewable changes. Explain what you changed.
- Do not add libraries beyond section 4 without asking.
- Never invent content that section 2 forbids. When information is missing, use a clearly marked placeholder such as `[Placeholder: to be provided by founder]`.
- If something in the brief is ambiguous, ask a question before building.
- Do not add decorative elements or animation that has no purpose.

---

## 15. Open questions for the founder

- Who is the first target audience (students, employees, HR)?
- Final assessment questions, and whether the image-preference component stays in version 1.
- Domain name, and a real contact email or form endpoint.
- Whether the 8 pages can be merged into fewer.
- Any existing research or references the site should cite.
- A check that the name "Coherence" is not already in heavy use by another product.

---

## 16. TSE: The Karma Explorer (concept, not built)

> **Status:** Concept stage. Not yet built. It is a concept specification, not a working product, and has not been tested for reliability or validity.

**What it is:** A proposed reflective assessment agent that helps an individual explore their tendencies (T), situations (S), emotions (E), and the actions (Karma) that follow. It is a reflective tool — not a clinical diagnosis, a personality label, or an employee-performance rating.

### Intersection terminology (Framework working labels)
- **Swabhava** (Tendencies + Emotions): our own nature — where what we are inclined towards meets what we feel.
- **Prarabdha** (Tendencies + Situations): where our tendencies meet the circumstances we find ourselves in.
- **Bhoga** (Situations + Emotions): what we go through and feel as situations unfold.
- **Karma** (all three together): how the interaction shows up in our actual decisions and actions.

*Note: These terms are working labels within the framework; they do not suggest that situations are predetermined or carry a hidden purpose.*

### How it is planned to work
- **Structured questions:** standardised questions answered on consistent scales.
- **Adaptive conversation:** follow-up questions that explore interesting, unclear, or contradictory answers, one at a time.

### Six planned modules
1. **Tendencies:** motivations, inclinations, and recurring preferences.
2. **Situations:** environment, career experiences, opportunities, and constraints.
3. **Emotions:** satisfaction, frustration, trust, confidence, and belonging.
4. **Intersections:** how the three overlap (Swabhava, Prarabdha, Bhoga).
5. **Karma:** actual decisions, responses, and actions.
6. **Awareness:** recurring patterns and conscious change.

### Planned principles
- Keeps the user's own words separate from any AI interpretation.
- Keeps contradictory answers instead of discarding them.
- Never reduces the profile to a single Karma score; each dimension is reported separately.
- Asks one question at a time, avoids leading questions, and allows uncertainty and disagreement.
- Does not infer clinical conditions or support employment decisions.
- Lets the user review, correct, and delete their records.
- Any stored history or research use would require explicit consent and privacy controls.

### Honest status
- The first pilot is exploratory. Reliability and validity have not been tested, and the tool should not be treated as a validated professional instrument until they have.
- On the website (`Assessment.tsx`, when built), present this as a concept specification with a CTA to join the early-access community — no fake chat UI, no "Start" button, and no scores, bars, or progress visuals.
