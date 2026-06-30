# Design System And Preferences

## Design Principle

Make it look like a restrained product designed for real Persian fitness users. No fake AI gloss, random gradients, generic bento cards, or decorative dashboard noise.

The tone should be:

- Premium but quiet.
- Athletic but not aggressive.
- Beginner-friendly.
- Persian-native.
- Dark, focused, and warm enough to feel human.

## Font

Use IRANYekan as the primary typeface.

Provided source:

`fonts/IRANYekanXVF.woff`

Implementation plan:

- Copy the variable WOFF font to `public/fonts/IRANYekanXVF.woff`.
- Load with `next/font/local`.
- Expose as a CSS variable, for example `--font-iran-yekan`.
- Apply it globally to Persian UI text.
- Keep English exercise names readable with `dir="ltr"` and a quiet secondary style.

Vendored file:

- `public/fonts/IRANYekanXVF.woff`

## Color Direction

The proposed palette is strong. I recommend keeping the identity but reducing the fully black-green feeling with slightly clearer hierarchy and one calmer page background.

### Core Tokens

```css
:root {
  --brand: #0F756D;
  --brand-dark: #074A45;
  --brand-soft: #D9F3EF;

  --bg: #081211;
  --surface: #101C1B;
  --surface-2: #182927;

  --text: #F4F7F6;
  --text-muted: #9CAAA7;

  --border: #263B38;

  --accent: #F2C14E;
  --danger: #E85D5D;
  --success: #35CFA3;
}
```

### Recommended Adjustments

Add these supporting tokens during implementation:

```css
:root {
  --bg-elevated: #0B1716;
  --surface-hover: #1D302E;
  --brand-ring: #45B7AA;
  --warning-soft: #2E2614;
  --success-soft: #12362D;
  --danger-soft: #351A1A;
}
```

Reason:

- `--bg-elevated` prevents the entire app from becoming flat black-green.
- `--surface-hover` creates tactile card feedback.
- `--brand-ring` gives accessible focus without using neon.
- Soft semantic backgrounds allow useful badges without loud colors.

## Color Usage

- `--bg`: body background.
- `--surface`: main cards, detail sheet, top summary.
- `--surface-2`: nested metric strips and selected media frames.
- `--brand`: primary actions, active states, progress accents.
- `--brand-dark`: deep overlays and active pressed states.
- `--brand-soft`: rare light chip background only when used inside dark contrast-safe containers.
- `--accent`: coach tip icon, small highlight, key metric emphasis.
- `--success`: completion/check state only.
- `--danger`: error or unavailable media state only.
- `--text`: main headings and exercise names.
- `--text-muted`: descriptions, English names, metadata.
- `--border`: card outlines and dividers.

## Layout Style

- Mobile-first single column.
- Desktop uses a centered content shell with a tasteful two-column grid only when there is enough width.
- Use open spacing and clean surfaces, not stacked nested cards.
- Exercise cards should feel tappable and product-grade.
- Detail view should be a bottom sheet on mobile and a dialog panel on desktop.

## Component Feel

### Header

- Compact app header.
- Workout title is the main visual anchor.
- Coach tip appears as a warm callout, not a chat bubble.

### Exercise Card

- Image on the right in RTL.
- Strong Persian title.
- English name as muted metadata.
- Metrics as compact tokens.
- One primary muscle chip.
- Entire card is interactive.

### Detail Sheet

- Video/media first.
- Then title and quick metrics.
- Then muscles and coach tip.
- Then instructions.
- Avoid long walls of text by using numbered steps and comfortable line height.

## Motion

Use Motion for React sparingly:

- Card press/hover lift.
- Detail sheet enter/exit.
- Backdrop fade.
- Optional stagger for exercise list.

Do not animate every element. Motion should make the UI feel responsive, not theatrical.

## RTL Rules

- Set `html` to `dir="rtl"` and `lang="fa"`.
- Use CSS logical properties.
- Keep English names inside `dir="ltr"` spans.
- Mirror directional icons.
- Do not mirror exercise photos or videos.

## Exact Color Reference Images

Deterministic SVG boards are stored in `docs/visuals/`:

- `01-color-usage.svg`
- `02-mobile-workout-screen.svg`
- `03-exercise-detail-sheet.svg`
- `04-desktop-responsive-layout.svg`

These are intentionally vector references, not AI-generated mockups, so the hex colors remain exact.

