# AI Engineer Journey

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The repository owner is learning Applied AI / Generative AI Engineering. The owner primarily studies on a laptop, during both daytime and evening, as confirmed in this redesign request. The interface must remain usable on mobile.

## Product Purpose

Help the learner choose the next topic, practice it, record notes and real study time, and build projects as evidence of understanding. The official scope and curriculum are defined by [AI_ENGINEER_ROADMAP.md](AI_ENGINEER_ROADMAP.md); newer direct user requests take precedence for changes.

## Operating Context

A personal learning workspace covering Python, engineering fundamentals, ML/DL, LLM APIs, RAG/Agents, Model Engineering, production and portfolio work. The learner uses local Next.js in a browser, with backup export/import. Estimated curriculum duration is guidance, not a deadline.

## Capabilities and Constraints

- The working MVP has dashboard metrics, 40 topic statuses, list/graph roadmap, resources, notes, projects/milestones, study sessions, heatmap, streak and preferences.
- Local learner state uses localStorage and validated JSON backups. Supabase Auth, session persistence and local transfer are implemented behind optional environment configuration; the remote project and live Auth/RLS verification still await an authorized Supabase connection. Only study sessions use cloud; other learning data remains browser-local. See the [UI and Supabase plan](../planning/UI_SUPABASE_PLAN.md).
- Preserve the functioning CRUD, storage key/schema and existing learner data.
- Never invent sessions, completed topics, projects or AI responses. Learning completion requires an explicit learner action.
- Future AI/backend capabilities are labeled as planned.
- UI is English; explanations and learning guidance are Vietnamese.

## Brand Commitments

Keep the AI Engineer Journey name. The user selected the familiar dashboard preview with slate/lavender colors and asked to follow that preview. Dark is the default regardless of operating-system preference; provide an explicit light/dark toggle and remember the choice in this browser. UI work precedes backend work. See [the built design system](../architecture/DESIGN.md) and [direction contract](../architecture/UI_DESIGN_BRIEF.md).

## Evidence on Hand

AI_ENGINEER_ROADMAP.md, the existing MVP, curriculum.ts, domain tests and desktop/mobile Playwright workflows. There is no supplied reference image or requirement to add photography.

## Product Principles

- Learning actions take priority over decorative analytics.
- Preserve truthful progress and useful next steps.
- Keep labels readable and interactions familiar.
- Retain data ownership and clear backup/recovery controls.

## Accessibility & Inclusion

Keyboard navigation, clear focus, labeled controls, sufficient text contrast, responsive reflow and reduced-motion support. Check laptop and mobile layouts and longer text. Daytime and evening laptop use must both remain comfortable.
