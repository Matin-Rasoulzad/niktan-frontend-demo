# Frontend Architecture Plan

## Stack Decision

Use:

- Next.js App Router
- TypeScript
- Tailwind CSS v4
- Base UI
- Motion for React
- Zod

Use conditionally:

- TanStack Query only if workout data is loaded from an external/runtime endpoint.
- React Hook Form only if a real form is added later, such as filters, preferences, or feedback.

Do not add unused libraries just because they are available. Senior frontend work means choosing the right tool at the right boundary.

## App Shape

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
  components/
    workout/
      CoachTip.tsx
      ExerciseCard.tsx
      ExerciseDetailDialog.tsx
      ExerciseList.tsx
      WorkoutHeader.tsx
      WorkoutSummary.tsx
    ui/
      Button.tsx
      MediaFrame.tsx
      MetricPill.tsx
      MuscleChip.tsx
  features/
    workout/
      getWorkoutDay.ts
      normalizeWorkoutDay.ts
      workout.schema.ts
      workout.types.ts
  lib/
    query/
      query-client.ts
    media/
      remote-media.ts
  public/
    fonts/
      PeydaWebVF_subset.woff2
```

## Data Strategy

The frontend must not be hardcoded to the supplied JSON shape in component markup.

Use a data access boundary:

```mermaid
flowchart RTL
  A["Raw source: local JSON or remote endpoint"] --> B["Zod schema validation"]
  B --> C["Normalization layer"]
  C --> D["Typed WorkoutDay model"]
  D --> E["Server component page"]
  E --> F["Client components for interactions"]
```

Rules:

- Components receive typed view models.
- The source can be local JSON now and remote API later.
- Zod validates runtime data.
- Normalization handles mojibake repair, missing fields, defaults, and derived labels.
- UI components do not know whether data came from JSON, CMS, API, or cache.

## Caching Strategy

### Local Data

For the hiring assignment, clean normalized JSON can be imported statically. This gives the fastest, most reliable result.

### Remote Workout Data

If an external workout endpoint is introduced:

- Fetch in Server Components where possible.
- Use Next.js `fetch` caching with `next.revalidate`.
- Add cache tags for future invalidation.
- Validate response with Zod before rendering.
- Hydrate TanStack Query only for client-side refetching or interactive async states.

### Remote Images

Use `next/image` for exercise images.

Plan:

- Configure `remotePatterns` for trusted media domains only.
- Use explicit image sizes.
- Use `placeholder` or dominant-color fallback where practical.
- Set a reasonable `minimumCacheTTL`.
- Never pass arbitrary unvalidated image domains directly to `next/image`.

### Remote Videos

Use native `<video>` with:

- `preload="metadata"`
- poster image from optimized image path
- lazy rendering inside detail dialog
- no autoplay by default

Do not proxy/cache large videos inside the app unless offline playback is a product requirement. Let the media CDN/browser cache handle video bytes.

## Rendering Boundaries

Server components:

- Page composition.
- Data loading and validation.
- Static metadata.
- Font setup.

Client components:

- Exercise detail dialog state.
- Video controls.
- Motion transitions.
- Interactive buttons.

## UI Libraries

### Tailwind CSS v4

- Use CSS theme variables as the design token source.
- Keep arbitrary values rare and purposeful.
- Use logical spacing utilities or CSS where RTL precision matters.

### Base UI

Use for accessible primitives:

- Dialog for exercise details.
- Tooltip only if icon-only controls need explanation.

Base UI is unstyled, so all visual styling remains our own.

### Motion for React

Use for:

- Detail dialog enter/exit.
- Card interaction feedback.
- Reduced-motion safe transitions.

## Validation And Types

Use Zod as the runtime contract.

Suggested schemas:

- `ExerciseSchema`
- `WorkoutDaySchema`
- `WorkoutMediaSchema`

Export inferred TypeScript types from schemas to avoid duplicate model definitions.

## Accessibility

- Visible focus states.
- Button targets at least 44px where possible.
- Sufficient color contrast.
- Semantic headings.
- `alt` text for exercise images.
- Dialog focus management through Base UI.
- Respect `prefers-reduced-motion`.

## External References Checked

- Next.js App Router docs: https://nextjs.org/docs/app
- Next.js fetch caching: https://nextjs.org/docs/app/api-reference/functions/fetch
- Next.js Image: https://nextjs.org/docs/app/api-reference/components/image
- Tailwind v4 theme variables: https://tailwindcss.com/docs/theme
- Base UI quick start: https://base-ui.com/react/overview/quick-start
- TanStack Query App Router SSR: https://tanstack.com/query/v5/docs/framework/react/guides/advanced-ssr
- Zod docs: https://zod.dev/
- Motion for React: https://motion.dev/docs/react

