# Niktan Frontend Demo

This project turns a workout data source into a polished, mobile-first training screen with validated data, local typography, responsive UI, smooth interactions, and a high-impact exercise detail sheet. It is intentionally a demo deliverable, not a deployed production service.

## Project Snapshot

| Area | Decision |
| --- | --- |
| Product | Persian RTL workout-of-the-day experience |
| Primary viewport | iPhone 14 Pro Max mobile view |
| Desktop viewport | 16:10 2K desktop review view |
| Theme coverage | Light mode first, with a polished dark mode |
| Data model | Source-agnostic workout data validated with Zod |
| Scope | Frontend-only demo, no deployment |

## Stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js App Router, React, TypeScript |
| Styling | Tailwind CSS v4, CSS theme tokens, local IRANYekan font |
| Interaction | Base UI Dialog, Motion for React |
| Data contract | Zod validation and normalization |
| Ready for later | TanStack Query and React Hook Form are installed but intentionally unused until a real client-refetching or form flow exists |

## Gallery

All final screenshots live in [`public/gallery`](public/gallery). The MP4 recording was intentionally ignored.

### Light Mode

| Mobile, iPhone 14 Pro Max | Mobile, iPhone 14 Pro Max |
| --- | --- |
| <img src="public/gallery/mobile/light/01-overview-top.png" alt="Light mobile overview top" width="260"> | <img src="public/gallery/mobile/light/02-exercise-list.png" alt="Light mobile exercise list" width="260"> |
| Overview, coach tip, rhythm, and summary cards | Exercise list with dynamic workout cards |
| <img src="public/gallery/mobile/light/03-detail-media.png" alt="Light mobile detail media" width="260"> | <img src="public/gallery/mobile/light/04-detail-instructions.png" alt="Light mobile detail instructions" width="260"> |
| Detail sheet with video, metrics, and muscles | Detail sheet instructions with pinned action |

| Desktop, 16:10 2K | Desktop, 16:10 2K |
| --- | --- |
| <img src="public/gallery/desktop/light/01-overview.png" alt="Light desktop overview" width="520"> | <img src="public/gallery/desktop/light/02-detail-dialog.png" alt="Light desktop detail dialog" width="520"> |
| Responsive overview grid | Desktop exercise detail dialog |

### Dark Mode

| Mobile, iPhone 14 Pro Max | Mobile, iPhone 14 Pro Max |
| --- | --- |
| <img src="public/gallery/mobile/dark/01-overview-top.png" alt="Dark mobile overview top" width="260"> | <img src="public/gallery/mobile/dark/02-detail-media.png" alt="Dark mobile detail media" width="260"> |
| Dark overview and summary | Dark detail sheet with video and metrics |

| Desktop, 16:10 2K |
| --- |
| <img src="public/gallery/desktop/dark/01-overview.png" alt="Dark desktop overview" width="760"> |
| Dark responsive overview grid |

## What Is Included

- Mobile-first Persian RTL workout overview.
- Light mode first, with a polished dark mode toggle.
- Dynamic exercise cards rendered from validated workout data.
- Zod schema and normalization boundary before UI rendering.
- Remote workout source support through `WORKOUT_DAY_URL`.
- `next/image` remote media handling with allowlisted domains and cache TTL.
- Exercise detail dialog with video, metrics, muscles, tip, and instructions.
- Motion-based card, list, dialog, and theme transitions.
- Stable screenshot gallery for reviewer-friendly presentation.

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

## Documentation Map

| Badge | Document | Why it exists |
| --- | --- | --- |
| ![PRD](https://img.shields.io/badge/PRD-product-0F756D?style=for-the-badge&logo=readthedocs&logoColor=white) | [Product requirements](docs/PRD.md) | Business goal, audience, scope, and success criteria |
| ![Design](https://img.shields.io/badge/Design-system-F2C14E?style=for-the-badge&logo=figma&logoColor=111111) | [Design system](docs/DESIGN_SYSTEM.md) | Color, typography, RTL, motion, and visual direction |
| ![Architecture](https://img.shields.io/badge/Frontend-architecture-074A45?style=for-the-badge&logo=nextdotjs&logoColor=white) | [Frontend architecture](docs/FRONTEND_ARCHITECTURE.md) | Folder structure, data boundary, caching, rendering, accessibility |
| ![Episodes](https://img.shields.io/badge/Implementation-episodes-35CFA3?style=for-the-badge&logo=githubactions&logoColor=063B32) | [Implementation episodes](docs/IMPLEMENTATION_EPISODES.md) | Episode-by-episode delivery plan and acceptance criteria |

Additional final review note: [Code review notes](docs/CODE_REVIEW.md).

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

## Quality Checks

```bash
npm run lint
npm run build
```

Browser QA was also used for mobile and desktop layout checks, detail-dialog interaction, theme switching, and console health.

## AI Usage

AI was used across the whole process as an acceleration layer: planning, product framing, frontend implementation, documentation, review, and QA. It was not treated as an autonomous replacement for engineering judgment.

The most important part of the workflow was human-in-the-loop development, as discussed in the meeting: product direction, UX taste, acceptance decisions, and final review stayed with the human owner while AI helped move faster through exploration and execution.

Codex 5.5 with low-medium reasoning was used for this iteration because Claude was not available at the time. The final code remains data-driven, manually inspected, and verified with local checks.
