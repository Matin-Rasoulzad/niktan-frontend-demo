# Niktan Frontend Demo

Persian RTL "Today's Workout" experience built for a frontend hiring task.

The goal is intentionally narrow: turn a workout data source into a polished, mobile-first product screen with clean architecture, strong visual hierarchy, and no backend complexity.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Base UI
- Motion for React
- Zod
- IRANYekan local variable font

TanStack Query and React Hook Form are part of the target stack, but they are not used in this first scope because the current product has no client refetching workflow and no forms. The data boundary is ready for TanStack Query if the workout source becomes a client-refetched endpoint.

## Run Locally

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

If port `3000` is busy:

```bash
npm run dev -- --port 3001
```

## What Is Implemented

- Mobile-first Persian RTL workout page.
- Light mode first, with an optional dark theme toggle.
- Local IRANYekan font through `next/font/local`.
- Data-driven exercise cards from a validated workout model.
- Zod schema validation and normalization layer.
- Remote workout endpoint support through `WORKOUT_DAY_URL`.
- Next Image remote allowlist and cache TTL for exercise images.
- Exercise detail dialog with video, metrics, muscles, tip, and instructions.
- Accessible dialog behavior through Base UI.
- Subtle Motion entry animation.
- Clean fallback when exercise images or videos are unavailable.

## Architecture Notes

The UI does not read the raw JSON directly. The flow is:

```text
Raw/local or remote source -> Zod validation -> normalization -> typed view model -> UI components
```

This keeps the frontend dynamic. The supplied JSON can be replaced by a remote endpoint without rewriting the card or detail components.

External media is handled carefully:

- Exercise images use `next/image`.
- Remote image domains are allowlisted in `next.config.ts`.
- Image optimization uses a 30-day minimum cache TTL.
- Videos are rendered only inside the detail dialog and use `preload="metadata"`.

## Screenshots

### Desktop

![Desktop workout overview](/screenshots/desktop-overview.png)

### Mobile

![Mobile workout overview](/screenshots/mobile-overview.png)

### Detail Sheet

![Mobile exercise detail](/screenshots/mobile-detail.png)

## AI Usage

AI was used for planning, implementation review, documentation structure, and QA guidance. The code was still inspected, adjusted, and verified manually with lint, production build, and rendered browser checks.

## Verification

Commands run:

```bash
npm run lint
npm run build
```

Rendered checks:

- Desktop overview loaded successfully.
- Mobile overview loaded successfully.
- Theme toggle changed the document theme.
- Exercise card opened the detail dialog.
- Detail dialog showed video, metrics, muscles, and instructions.
- Fresh browser console logs were clean after fixes.

