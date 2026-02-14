# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server at localhost:3000
npm run build        # Production build
npm run lint         # Run ESLint
npx prisma generate  # Regenerate Prisma client after schema changes
npx prisma db push   # Apply schema changes to SQLite database
```

## Setup

```bash
npm install
cp .env.example .env
npx prisma generate && npx prisma db push
```

Required env vars: `DATABASE_URL` (SQLite, defaults to `file:./dev.db`), `NEXTAUTH_SECRET`, Stripe keys. See `.env.example`.

## Architecture

FurLove is a dog walking marketplace built with **Next.js 16 App Router**, **TypeScript**, **Tailwind CSS v4**, **Prisma** (SQLite), and **NextAuth.js**.

Three user roles: **OWNER** (dog owners), **WALKER** (dog walkers), **ADMIN**.

### Key directories

- `src/app/api/` — REST API route handlers (auth, walkers, dogs, bookings, walks, messages, reviews)
- `src/app/` — Pages organized by feature (auth, dashboard, walkers, dogs, bookings, messages, walks)
- `src/components/ui/` — Reusable UI primitives (Button, Card, Modal, Input, Select, Textarea, Avatar, Badge, Rating)
- `src/components/layout/` — Navbar, Sidebar, Footer
- `src/components/tracking/` — WalkMap (Leaflet GPS visualization)
- `src/lib/` — Core utilities: `auth.ts` (NextAuth config), `prisma.ts` (singleton client), `store.ts` (Zustand)
- `src/types/index.ts` — All TypeScript interfaces
- `src/utils/helpers.ts` — Formatting, validation, distance calculation, pricing utilities
- `prisma/schema.prisma` — Database schema (single source of truth for data models)

### Auth pattern

NextAuth.js with credentials provider and JWT sessions. Auth config is in `src/lib/auth.ts` (exported as `authOptions`). Every protected API route calls `getServerSession(authOptions)` and checks `session.user.role` for authorization. Session includes `id`, `email`, `name`, `role`, `avatar`, `isVerified`. Type extensions are in `src/types/next-auth.d.ts`.

Client-side auth uses `src/context/AuthContext.tsx` (`useAuth()` hook) wrapping NextAuth's `SessionProvider` via `src/components/Providers.tsx`.

### State management

- **Server**: Prisma queries inline in API route handlers (no service layer)
- **Client**: Zustand store (`useAppStore` in `src/lib/store.ts`) manages notifications, messages, active walk tracking, walker search filters, and sidebar UI state

### Data flow

API routes return `{ success: boolean, data?: T, error?: string }`. Frontend pages fetch from `/api/*` using the Fetch API directly (no shared API client).

### Booking lifecycle

`PENDING → CONFIRMED → IN_PROGRESS → COMPLETED` (or `CANCELLED`). Moving to `IN_PROGRESS` creates a `Walk` record. GPS `LocationUpdate` records are appended during active walks via `/api/walks/[id]/tracking`. Completion finalizes the Walk with `endTime` and `actualDuration`.

### Reviews and ratings

Reviews are one-per-booking (unique constraint on `bookingId`), only allowed on `COMPLETED` bookings. Submitting a review recalculates the walker's average rating on `WalkerProfile`.

### Multi-value fields in Prisma

`WalkerProfile.availableDays` and `acceptedDogSizes` are stored as comma-separated strings (SQLite has no array type). Parse with `.split(',')`, serialize with `.join(',')`.

### Leaflet / maps

`WalkMap` component uses dynamic imports (`next/dynamic` with `ssr: false`) to avoid SSR issues with Leaflet.

### Path alias

`@/*` maps to `./src/*` (configured in `tsconfig.json`).

## Workflow Orchestration

### 1. Plan Mode Default
- Enter plan mode for ANY non-trivial task (3+ steps or architectural decisions)
- If something goes sideways, STOP and re-plan immediately - don't keep pushing
- Use plan mode for verification steps, not just building
- Write detailed specs upfront to reduce ambiguity

### 2. Subagent Strategy to keep main context window clean
- Offload research, exploration, and parallel analysis to subagents
- For complex problems, throw more compute at it via subagents
- One task per subagent for focused execution

### 3. Self-Improvement Loop
- After ANY correction from the user: update 'tasks/lessons.md' with the pattern
- Write rules for yourself that prevent the same mistake
- Ruthlessly iterate on these lessons until mistake rate drops
- Review lessons at session start for relevant project

### 4. Verification Before Done
- Never mark a task complete without proving it works
- Diff behavior between main and your changes when relevant
- Ask yourself: "Would a staff engineer approve this?"
- Run tests, check logs, demonstrate correctness

### 5. Demand Elegance (Balanced)
- For non-trivial changes: pause and ask "is there a more elegant way?"
- If a fix feels hacky: "Knowing everything I know now, implement the elegant solution"
- Skip this for simple, obvious fixes - don't over-engineer
- Challenge your own work before presenting it

### 6. Autonomous Bug Fixing
- When given a bug report: just fix it. Don't ask for hand-holding
- Point at logs, errors, failing tests -> then resolve them
- Zero context switching required from the user
- Go fix failing CI tests without being told how

## Task Management
1. **Plan First**: Write plan to 'tasks/todo.md' with checkable items
2. **Verify Plan**: Check in before starting implementation
3. **Track Progress**: Mark items complete as you go
4. **Explain Changes**: High-level summary at each step
5. **Document Results**: Add review to 'tasks/todo.md'
6. **Capture Lessons**: Update 'tasks/lessons.md' after corrections

## Core Principles
- **Simplicity First**: Make every change as simple as possible. Impact minimal code.
- **No Laziness**: Find root causes. No temporary fixes. Senior developer standards.
- **Minimal Impact**: Changes should only touch what's necessary. Avoid introducing bugs.
