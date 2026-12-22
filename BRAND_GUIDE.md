# ApoloAI — brand guide v0.2

## Direction

**Monochrome Cosmic**: an ultra-minimal, black-first desktop IDE with a restrained spatial/HUD atmosphere. The interface relies on luminance, typography, data hierarchy and very fine borders—not on a saturated brand color.

Use near-black canvas and sidebar surfaces, charcoal cards, subtle elevated headers, white primary text and quiet grey metadata. Add sparse star/particle details only to dedicated hero, profile or empty-state surfaces. Keep the editor, terminal, code review and conversation areas clean and distraction-free.

## Core color tokens

| Role | Hex | Use |
|---|---:|---|
| Absolute canvas | `#030303` | Main window / primary workspace |
| Sidebar | `#070708` | Navigation rail and fixed sidebars |
| Card | `#0D0D0E` | Panels, KPI cards and grouped surfaces |
| Elevated | `#17171A` | Header, profile banner and raised regions |
| Elevated 2 | `#202024` | Secondary raised surfaces |
| Border subtle | `#1F1F24` | Hairline dividers and card outlines |
| Border strong | `#2A2A2F` | Active outlines and stronger separation |
| Active / hover | `#2D2D30` | Selected rows, segmented controls and hover |
| Active strong | `#3D3D3D` | High-contrast selected controls |
| CTA background | `#E5E5E7` | Primary action surface |
| CTA foreground | `#09090B` | Text/icons on the light CTA |
| Primary text | `#F5F5F6` | Titles, body text and key values |
| Secondary text | `#A1A1AA` | Labels, descriptions and metadata |
| Muted text | `#8E8E93` | Hints, timestamps and quiet labels |

## Monochrome semantic colors

Success, warning, danger, info, agent roles and diff marks should remain within the neutral grey scale in the ApoloAI theme. Keep their meaning clear through labels, icons, placement and contrast, rather than hue. Do not introduce saturated green, blue, purple, yellow or red into the brand palette.

## Spatial / HUD language

- Star fields and tiny particles are allowed only on selected hero/profile/empty-state surfaces.
- Use small four-point sparkles sparingly; keep them low-opacity and peripheral.
- Do not place particle textures behind code, long text, charts or dense controls.
- Use micro-labels and compact uppercase badges for states such as `LOCAL`, `FREE` and connection status.
- Prefer thin 1px borders, moderate 8–12px card corners and 6px control corners.
- Avoid heavy shadows, neon glow, gradients and decorative color.

## Layout and typography principles

- Desktop navigation sidebar: approximately 220–240px when expanded.
- Main content should use clear grids and strong alignment. Dashboard-style pages may use four KPI cards and an asymmetric analytics/model layout.
- Use a neutral geometric sans-serif. Prefer the existing platform font stack unless the desktop runtime explicitly supports bundling a licensed font.
- Use tabular numerals for metrics, token counts and timestamps.
- Keep headings slightly tight; secondary information should be quieter, not tiny.
- The application chrome should remain compact and unobtrusive.

## Implementation boundary

`packages/desktop/plugins/apoloai-brand/` contributes **ApoloAI — Monochrome Cosmic** through the native OpenCode (Rune) theme plugin API. It sets the theme palette and available v2 theme tokens. The user must select the theme once in Settings → Appearance unless a later native app change makes it the default.

The first plugin theme does not yet add the star-field artwork or rebrand the window title, executable, installer, app icon, update channel or signing identity. Those require separate, coordinated implementation work.
