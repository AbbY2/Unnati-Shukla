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
- **Display:** Spectral (serif, self-hosted via Bunny) → `--font-display`. Emphasis is **serif italic in accent**, never gradient text.
- **UI/body:** Be Vietnam Pro (brand) → `--font-sans`.
- **Labels/annotations:** Spline Sans Mono → `--font-mono`, via `.atlas-label` (uppercase, 0.24em tracking) — the specimen/measurement register.

## Materials & components
- `.plate` / `.plate-raised` — paper cards; elevation declared once (hairline border at rest, ink shadow on hover). The legacy `.glass`/`.glass-strong` classes alias these so the whole site inherits the world.
- `.plate-ink` — deep-ink specimen plate.
- `.grid-atlas` / `.grid-atlas-fine` — the atlas's own **measurement canvas** (the one justified grid overlay; a raise from the emission-rail challenger), always masked/low-opacity.
- `.atlas-label` — mono specimen labels; registration corner-marks on plates.
- Astryx (`BrandButton`, `TextInput`, `TextArea`) themed to the accent + Be Vietnam Pro via unlayered overrides in `globals.css`.
- Icons: hand-drawn SVG linework (`currentColor`), one stroke weight.

## Motion (the user asked for more)
- **Hero:** `AtlasEye` — an engraved eye cross-section whose structure draws itself (`draw-in` on `pathLength=1` paths), retinal vessels trace in accent, a scan-line sweeps, the fovea blinks, labels rise. (`src/components/atlas/AtlasEye.tsx`.)
- Scroll-driven inward "journey" tunnel; count-up stat ledger; vessel-tracing fundus; hover scan-sweeps on instrument plates; marquee testimonials; slow engraved iris target on the close.
- Keyframes in `globals.css` (`draw-in`, `scan-x`, `atlas-float`, `blink-dot`); eased with `ease-out-strong`. All respect `prefers-reduced-motion`.

## Browser surfaces
Selection, scrollbar, focus ring themed from the palette (`globals.css`).

## Responsive
Mobile-first stacking across all 15 sections (verified at 375px and desktop): hero two-column → stacked; condition/tech grids → single column; booking stepper condenses to numerals; horizontal rails scroll.

## Honest risks / to replace before launch
- Measurement grid is a known generated-UI signature; here it is world-core (a measurement surface) and kept subtle — revisit if it ever reads as decoration.
- Client assets still pending (see PRODUCT.md): real email, confirmed map, hero/clinic photography, stat/testimonial sign-off. Doctor portrait (`/public/doctor.jpg`) is present.
- The old 3D particle-eye components (`src/components/three/*`) are now unused (kept on disk, not bundled).
