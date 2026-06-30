# Code Review Notes

## Scope

Final review for the frontend-only Niktan workout demo after implementation and polish.

Reviewed areas:

- Data loading, validation, and normalization.
- RTL layout and responsive workout cards.
- Exercise detail dialog behavior.
- Theme switching behavior.
- Remote media handling.
- README and supporting docs.

## Findings

No blocking issues remain in the reviewed scope.

Resolved during final wrap-up:

- Exercise level could wrap into the card content row instead of staying under the image.
- Long workout titles were too visually fragile on narrow mobile cards.
- English exercise name in the detail sheet was left-aligned instead of centered under the Persian title.

## Quality Notes

- Exercise UI is rendered from typed data, not hardcoded card markup.
- Zod validation protects the raw/local or remote data boundary.
- Base UI owns dialog accessibility behavior.
- Videos are loaded only inside the detail sheet with `preload="metadata"`.
- Local font loading avoids external font dependency.
- TanStack Query and React Hook Form are intentionally unused until a real client-fetching or form workflow exists.

## Verification

Expected final checks:

```bash
npm run lint
npm run build
```

Browser QA should cover:

- Overview screen loads without a framework error overlay.
- Exercise cards remain readable on mobile.
- Level chip stays under the exercise image.
- Detail sheet opens, closes, and reopens.
- English detail subtitle is centered.
- Theme toggle changes state without console warnings.

## Residual Risk

- Media URLs depend on third-party availability.
- This is a demo without automated browser tests in CI.
- No deployment verification is included because deployment is out of scope.
