# Corporate Monk

Corporate Monk is an early-stage venture exploring how people's experiences and behaviour emerge from the interaction of three dimensions: **Tendencies** (who we are), **Situations** (what we encounter) and **Emotions** (what we experience), and how individuals align with the organisations they work in.

This repository contains the website, which introduces the **Coherence** framework, explains its proposed applications, and hosts a demo assessment.

> **Status:** The framework and assessment are under development. Nothing on this site has been scientifically validated, and the demo questions are placeholders.

## Features
- Interactive diagrams of the relationship between tendencies, situations and emotions
- The Framework page uses a responsive SVG Venn diagram: Tendencies, Situations and Emotions overlap, Karma sits at their shared centre, and Consciousness surrounds them as an observing ring
- Framework components can be selected in the diagram or from the five-button selector; selection updates the existing detail panel, with keyboard support and reduced-motion handling
- Pairwise overlap labels are marked as draft and appear only on wider screens
- Demo assessment driven by an editable questions file
- Early-access and contact forms with validation
- Responsive, accessible layout

## Tech stack
React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide, React Router, react-hook-form, zod

## Getting started
```bash
npm install
npm run dev
```

## Project context
See [`context.md`](./context.md) for the design system, content rules and build order.
