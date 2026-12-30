# DESIGN.md — Living Atlas of Sight

The visual world for Unnati Retina Clinic, documented from the built site. Seed: `unnati-retina-v1` (Persuade surface, redesign). Product truth lives in [PRODUCT.md](PRODUCT.md).

## Thesis
The clinic as a **living ophthalmic atlas** — ink linework on warm archival paper, alive with motion. It refuses the glowing-iris-on-black rut every eye-clinic site ships (which this site itself used to be).

## Palette (tokens in `src/app/globals.css`)
Light is the default (a plate printed on paper); dark is the lamp-lit specimen plate for dramatic sections (`.force-dark`) and the theme toggle. All are rgb-triplet CSS vars so Tailwind alpha works.

| Role | Light | Dark |
|---|---|---|
| `--page` ground | `#F5F0E6` warm ivory | `#11171B` specimen ink |
| `--alt` deeper plate | `#ECE5D6` | `#0C1114` |
| `--bright` card | `#FBF8F1` | `#181F24` |
| `--fg` ink | `#18212A` | `#EDE5D5` |
| `--fg-soft` secondary | `#4A5660` | `#A5A89E` |
| `--accent` (the one "alive" hue) | `#0E4D92` | `#65B6F0` |
| `--accent-live` | `#1472C0` | `#8ECEF7` |
| `--signal` (urgency, reserved) | `#B23A10` | `#E37B4A` |
| `--line` / `--line-strong` | ink @14% / 30% | ivory @14% / 28% |

**Discipline:** one accent owns "what is alive" (traced vessel, active step, primary action). `--signal` is reserved for genuine urgency and used sparingly. No gradient text; no glass-as-decoration; no per-item rainbow accents.

## Type
- **Display:** Spectral (serif, self-hosted via Bunny) → `--font-display`. Emphasis is **serif italic in accent**, never gradient text, and only in the hero, the simulator and the close. Used on every heading it becomes a template.
- **UI/body:** Be Vietnam Pro (brand) → `--font-sans`.
- **Labels/annotations:** Spline Sans Mono → `--font-mono`, via `.atlas-label` (uppercase, 0.24em tracking) — the specimen/measurement register.

## Materials & components
- `.plate` / `.plate-raised`: paper cards, elevation declared once.
- `.grid-atlas`: the measurement canvas behind the hero plate only, masked and low opacity.
- `.atlas-label`: mono labels, used **on figures only**. No kicker labels above headings.
- Figures (`src/components/atlas/`): `EyeSection` (shared, anatomically placed eye: fovea on the visual axis, optic nerve nasal and below, light enters at the cornea), `EyePlate` (hero), `FundusFigure` (one distinct finding per condition), `InstrumentFigure` (what each instrument does), `ReadingScene` (simulator).
- Astryx: `BrandButton`, `TextInput`, `TextArea`, `SegmentedControl`. Import the theme from `src/astryx-themes.ts`. `<Theme mode="light">` pins its wrapper to light, so `globals.css` sets `color-scheme: dark` on it under `.dark`.
- Dark sections use `.force-dark`; Astryx controls inside one also need a nested `<Theme mode="dark">`.
- Icons: hand-drawn SVG linework (`currentColor`), one stroke weight.

## Motion
One idea: **a ray of light is followed through the page**, and headings come into focus the way sight clears.
- **Hero:** the eye draws itself, rays converge on the fovea, a signal leaves along the optic nerve. Text entrances are CSS (`.focus-in`, `.rise-in`), so they never wait for JavaScript.
- **Journey:** a sticky section where scroll moves a camera through the eye across six clickable stages.
- **Headings:** `FocusIn` (blur to sharp, once) only where the section is about seeing: hero, retina story, simulator, close. Other headings are still; their figure is the entrance.
- **Warning signs** (`WarningView`): floaters, flashes and the curtain, seen from inside the eye. Flashes stay far below three per second.
- **Interactive figures:** condition finding/goal toggle, simulator divider, OCT scan line. Each demonstrates itself once, then waits for the visitor.
- **Loops** run only on screen (`.live-figure[data-live]`) and explain function; none is decoration.
- **Rules:** the resting state of every figure is the finished drawing; figures that count render the true number by default; reduced motion shows finished states; never branch rendered markup on `useReducedMotion` (it breaks hydration), hide with `motion-reduce:` instead; never observe an element that is itself fully clipped, observe its frame.
- No custom cursor.

## Browser surfaces
Selection, scrollbar, focus ring themed from the palette (`globals.css`).

## Responsive
Checked on the production build at 320, 375, 768, 1280, 1440 and 1920 px wide and 812×375 landscape, with no horizontal overflow.
- Phones: text first in the hero; a fixed Call / WhatsApp / Book bar that steps aside for the booking form; conditions become an accordion.
- `short:` variant (low landscape windows) puts the journey side by side. It is a plugin variant because a raw entry in `screens` disables all `max-*` variants.
- Touch targets are at least 44px; form fields are 48px with 16px text so iOS does not zoom.

## Honest risks / to replace before launch
- Measurement grid is a known generated-UI signature; here it is world-core (a measurement surface) and kept subtle — revisit if it ever reads as decoration.
- Client assets still pending (see PRODUCT.md). The portrait (`/public/doctor.jpg`) is only 171×227px, so it is shown small on purpose.
- Medical wording and the condition illustrations need review by the clinic.
- The old 3D particle-eye components (`src/components/three/*`) are now unused (kept on disk, not bundled).
