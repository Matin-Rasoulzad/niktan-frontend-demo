# Niktan Frontend Demo

Persian RTL "Today's Workout" demo built as a focused frontend hiring assignment.

The project turns a workout data source into a polished, mobile-first training screen with validated data, local typography, responsive UI, and a high-impact exercise detail sheet. It is intentionally a demo deliverable, not a deployed production service.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Base UI
- Motion for React
- Zod
- `next/font/local` with vendored IRANYekan

TanStack Query and React Hook Form are installed as part of the target stack, but they are not used in this scope because the app has no client refetching flow and no forms.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

If the port is busy:

```bash
npm run dev -- --port 3001
```

## What Is Included

- Mobile-first Persian RTL workout overview.
- Light mode first, with a polished dark mode toggle.
- Dynamic exercise cards from validated workout data.
- Zod schema and normalization boundary before UI rendering.
- Remote workout source support through `WORKOUT_DAY_URL`.
- `next/image` remote media handling with allowlisted domains and cache TTL.
- Exercise detail dialog with video, metrics, muscles, tip, and instructions.
- Motion-based card, list, dialog, and theme transitions.
- Local screenshots for quick review.

## Architecture

The UI does not hardcode the exercise cards. Data flows through a source boundary before reaching components:

```text
Local JSON or remote endpoint
  -> Zod validation
  -> normalization
  -> typed WorkoutDay model
  -> server page
  -> interactive client components
```

This keeps the app replaceable at the data layer while preserving a simple frontend-only demo.

## Screenshots

![Desktop workout overview](/screenshots/desktop-overview.png)

![Mobile workout overview](/screenshots/mobile-overview.png)

![Mobile exercise detail](/screenshots/mobile-detail.png)

## Project Docs

- [Product requirements](docs/PRD.md)
- [Design system](docs/DESIGN_SYSTEM.md)
- [Frontend architecture](docs/FRONTEND_ARCHITECTURE.md)
- [Implementation episodes](docs/IMPLEMENTATION_EPISODES.md)
- [Code review notes](docs/CODE_REVIEW.md)

## Quality Checks

```bash
npm run lint
npm run build
```

Browser QA was also used for mobile and desktop layout checks, detail-dialog interaction, theme switching, and console health.

## AI Usage

AI was used as an engineering accelerator for planning, implementation support, review, and QA. The final code remains data-driven, manually inspected, and verified with local checks.
