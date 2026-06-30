# Implementation Episodes

## Episode 0 - Foundation

Goal: create a professional Next.js project baseline.

Tasks:

- Scaffold Next.js App Router with TypeScript.
- Install Tailwind CSS v4.
- Add Base UI, Motion for React, Zod.
- Add TanStack Query only if external data mode is implemented.
- Add React Hook Form only if a form is introduced.
- Copy the selected IRANYekan font file to `public/fonts`.
- Configure `next/font/local`.
- Add base metadata and RTL document setup.

Acceptance:

- App boots locally.
- IRANYekan renders.
- RTL document direction is correct.
- No unused demo content remains.

## Episode 1 - Data Contract

Goal: make the app dynamic and source-agnostic.

Tasks:

- Preserve raw files in `docs/raw`.
- Create clean app data source.
- Write Zod schemas.
- Add normalization layer for Persian text, missing media, and derived labels.
- Create typed `WorkoutDay` and `Exercise` view models.

Acceptance:

- Exercise cards render from data mapping.
- No exercise card is hardcoded.
- Invalid data fails gracefully with a useful fallback.

## Episode 2 - Visual System

Goal: implement the theme without making it look AI-generated.

Tasks:

- Add Tailwind v4 theme variables.
- Add global tokens and semantic color classes.
- Implement IRANYekan typography scale.
- Create reusable UI primitives: button, chip, metric pill, media frame.
- Add image fallback state.

Acceptance:

- UI has one coherent visual system.
- Colors match documented tokens.
- No default browser-looking controls.

## Episode 3 - Workout Screen

Goal: build the must-have assignment perfectly.

Tasks:

- Implement workout header.
- Implement coach tip callout.
- Implement summary strip.
- Implement responsive exercise list.
- Add card hover, focus, and pressed states.
- Optimize exercise images through `next/image`.

Acceptance:

- Mobile layout is excellent.
- Desktop layout is clean and not overbuilt.
- Every required field appears correctly.
- RTL spacing and text flow are correct.

## Episode 4 - Exercise Detail

Goal: add the best bonus feature.

Tasks:

- Implement Base UI dialog/bottom sheet.
- Add video area with poster/fallback.
- Add muscles, equipment, difficulty, RPE, tempo, rest, and instructions.
- Add Motion enter/exit transitions.
- Respect reduced motion.

Acceptance:

- Detail opens from every card.
- Dialog is keyboard accessible.
- Video does not load unnecessarily before detail view.
- Long Persian instructions remain readable.

## Episode 5 - Polish And QA

Goal: make the result feel deliverable.

Tasks:

- Test mobile viewport.
- Test desktop viewport.
- Check focus states.
- Check image fallback.
- Check external media allowlist.
- Run build/lint.
- Capture screenshots.
- Update README.

Acceptance:

- Build passes.
- Screenshots are added to README.
- README explains decisions and AI usage.
- No temporary files or debug UI remain.

## Episode 6 - Deployment

Goal: ship a clean public result.

Tasks:

- Deploy to Vercel or selected host.
- Verify production images and videos.
- Confirm font loads in production.
- Confirm remote media config works after deployment.
- Add production URL to README.

Acceptance:

- Public URL works.
- Mobile and desktop production screenshots match local.
- No broken external media.

