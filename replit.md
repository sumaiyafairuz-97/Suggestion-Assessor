# EVEE Suggestion Fit Finder

## Overview

EVEE Suggestion Fit Finder is an internal decision-support tool for product managers and designers. It helps teams evaluate whether a given use case is a good candidate for an AI-powered suggestion in their product. Users go through a guided quiz flow, answering questions about their use case (trigger clarity, impact, nature of help needed, etc.), and the system calculates a score, determines a suggestion category, and provides a recommendation with reasoning.

### Suggestion Categories (9 total)
**Core categories (6):** Next Best Action, Conversational Guidance, Intelligent Contextual Insight, Risk & Compliance Guardrail, Real-Time Call Health Indicator, Post-Call Coaching Insight

**Extended categories (3, gated — require ≥3 tag hits to surface):** Preventive Intervention, Opportunity Amplification, Knowledge Bridging. These only appear when user answers strongly support them; otherwise the system falls back to the core six or "not a fit."

The app follows a simple flow: Welcome → Quiz → Result, with a History page to review past assessments.

### Quiz Question Types
- **Multi-select questions (4):** Q1 (trigger clarity), Q2 (missing guidance impact), Q3 (system help nature), Q6 (customer benefits) — users can pick multiple options; checkboxes shown; no auto-advance
- **Single-choice questions (4):** Q4 (actionability), Q5 (specialist variability), Q7 (data complexity), Q8 (timeliness) — radio buttons; auto-advances on selection

### Multi-Select Scoring
- **Score per question:** takes the MAX value among selected options (prevents score inflation)
- **Tags per question:** union of all tags from selected options, each unique tag counted once per question (prevents tag inflation)
- Responses stored as `Record<string, string | string[]>` — backward compatible with existing single-answer assessments

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React 18 with TypeScript, bundled via Vite
- **Routing**: Wouter (lightweight client-side router)
- **State/Data Fetching**: TanStack React Query for server state management
- **UI Components**: shadcn/ui (new-york style) built on Radix UI primitives
- **Styling**: Tailwind CSS with CSS variables for theming, custom font families (Outfit for display, Inter for body)
- **Animations**: Framer Motion for page transitions and micro-interactions
- **Path aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Pages
- **Welcome** (`/`): Landing page where users name their use case before starting
- **Quiz** (`/quiz`): Step-by-step question flow with auto-advance on selection
- **Result** (`/result/:id`): Displays assessment score, category, recommendation, and visual previews of suggested UI patterns
- **History** (`/history`): Lists all past assessments with status badges

### Backend
- **Framework**: Express 5 on Node.js with TypeScript (tsx runtime)
- **API Pattern**: REST endpoints under `/api/` with a typed contract defined in `shared/routes.ts` using Zod schemas
- **Scoring Logic**: Server-side scoring engine in `server/routes.ts` — questions have weighted options with tags that map to suggestion categories
- **Dev Server**: Vite dev server is integrated as middleware in development; in production, static files are served from `dist/public`

### Data Layer
- **Database**: PostgreSQL via `node-postgres` (pg) connection pool
- **ORM**: Drizzle ORM with schema defined in `shared/schema.ts`
- **Schema Push**: Use `npm run db:push` (drizzle-kit push) to sync schema to database — no migration files needed for dev
- **Main Table**: `assessments` — stores title, description, raw answers (JSONB), calculated score, category, isRecommended flag, reasoning, and timestamp

### Shared Code (`shared/`)
- **`schema.ts`**: Drizzle table definitions and domain types (Question, AnswerOption, QuestionType)
- **`routes.ts`**: API contract with Zod schemas for request/response validation — used by both client and server for type safety

### Build System
- **Dev**: `tsx server/index.ts` with Vite middleware for HMR
- **Production Build**: Custom `script/build.ts` — builds client with Vite, then bundles server with esbuild. Server dependencies are selectively bundled (allowlist) to reduce cold start times
- **Output**: `dist/index.cjs` (server) and `dist/public/` (client assets)

### Key Design Decisions
1. **Shared types and contracts**: The `shared/` directory ensures client and server agree on API shapes and domain types without duplication
2. **Server-side scoring**: Score calculation happens on the backend to keep business logic centralized and prevent client-side manipulation
3. **JSONB for answers**: Raw quiz responses are stored as JSONB for flexibility — no need to normalize question/answer tables
4. **No authentication**: This is an internal tool, so there's no auth mechanism currently
5. **Static questions**: Questions are defined in server code (not in the database), making them easy to update but requiring a redeploy for changes

## External Dependencies

### Database
- **PostgreSQL**: Required. Connection via `DATABASE_URL` environment variable. The app will crash on startup if this is not set.

### Key NPM Packages
- **drizzle-orm** + **drizzle-kit**: ORM and schema management for PostgreSQL
- **express** (v5): HTTP server framework
- **@tanstack/react-query**: Async state management on the client
- **framer-motion**: Animation library for UI transitions
- **wouter**: Minimal client-side routing
- **zod** + **drizzle-zod**: Schema validation shared between client and server
- **shadcn/ui components**: Full suite of Radix-based UI primitives (accordion, dialog, tabs, toast, etc.)
- **date-fns**: Date formatting utilities
- **connect-pg-simple**: PostgreSQL session store (available but sessions not actively used)

### Replit-Specific
- **@replit/vite-plugin-runtime-error-modal**: Error overlay in development
- **@replit/vite-plugin-cartographer**: Dev tooling for Replit
- **@replit/vite-plugin-dev-banner**: Development banner indicator

### Static Assets
- The `attached_assets/` directory contains UI mockup images used on the Result page to show visual examples of each suggestion category (NBA cards, conversational guidance, risk guardrails, etc.)