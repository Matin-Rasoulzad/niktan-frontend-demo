# Product Requirements Document

## Product

Persian RTL "Today's Workout" frontend experience for a fitness + AI startup hiring task.

The deliverable is a single polished frontend page that transforms workout data into a calm, premium, beginner-friendly training screen. It must feel like a real product, not a generated template or a copied prototype.

## Business Goal

Show senior frontend judgment in a compact assignment:

- Strong visual taste under a small scope.
- Persian-native RTL UX.
- Clean data-driven architecture.
- Professional documentation and delivery habits.
- Thoughtful use of AI as an engineering accelerator, not as visible output.

## Audience

Primary user:

- Persian-speaking beginner trainee.
- Wants to understand today's workout quickly.
- Needs confidence, clarity, and safety cues more than advanced analytics.

Reviewer:

- Engineering/design lead evaluating product sense, frontend craft, code structure, responsiveness, and attention to detail.

## Core User Story

As a beginner trainee, I want to open today's workout, scan the exercises, and inspect any movement instruction so I can train safely without feeling overwhelmed.

## Required Experience

- Header with workout title, focus, and coach tip.
- Six exercise cards rendered from workout data.
- Each card shows image, Persian name, set x rep, rest time, and primary target muscle.
- Mobile-first RTL layout.
- Responsive desktop layout.
- No backend, auth, routing complexity, or unrelated product surface.

## Recommended Bonus Scope

Build one high-impact bonus only:

- Exercise detail sheet/dialog with video, metrics, muscles, tip, and step-by-step instructions.

This is the best bonus because it directly improves the workout experience and uses the richer fields already present in the data.

## Non-Goals

- Full fitness tracker.
- Calendar, streaks, profiles, subscriptions, dashboards, or analytics.
- AI chatbot or generated-looking content.
- Dark mode unless the main theme is finished to a high standard.
- Hardcoded exercise cards.
- Backend or database implementation.

## Success Criteria

- The page looks intentionally designed, not assembled from default components.
- All exercise content comes from validated data.
- RTL behavior is correct at layout, text, and interaction levels.
- External media is handled through allowlisted, cache-aware infrastructure.
- The UI works on mobile first, then scales gracefully to desktop.
- README and screenshots explain design decisions, implementation, and AI usage clearly.

## Data Summary

Source file: `docs/raw/workout-day.json`

Important fields:

- `day_title`
- `focus`
- `coach_tip`
- `exercises[]`
- `name_fa`
- `name_en`
- `image_url`
- `video_url`
- `sets`
- `reps`
- `rest_sec`
- `target_rpe`
- `tempo`
- `equipment`
- `difficulty_fa`
- `muscles[]`
- `tip`
- `instructions_fa[]`

The raw JSON currently appears mojibake-encoded in plain display, but it can be decoded into valid Persian text. The implementation should normalize this into clean UTF-8 app data while preserving the original raw file.

