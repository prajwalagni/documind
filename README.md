# Design System Strategy: The Nocturnal Architect

## 1. Overview & Creative North Star: "The Digital Curator"
This design system rejects the "standard dashboard" aesthetic in favor of **The Digital Curator**. Our North Star is a high-end, editorial-inspired workspace that feels less like a utility and more like a private studio. By leveraging deep tonal shifts and sophisticated typography, we move away from "flat" dark modes into a realm of tactile depth and atmospheric focus.

The system breaks the "template" look through **Intentional Asymmetry**. Instead of rigid, centered grids, we use breathing room (whitespace) as a functional element to guide the eye toward the AI’s output. Overlapping elements and layered surfaces create a sense of physical space, making the AI feel like a tangible entity living within a glass-and-ink environment.

---

## 2. Colors: Tonal Depth & The "No-Line" Rule
We define space through light and shade, not lines. Our palette relies on the interplay between `surface` tiers to create a seamless, liquid flow.

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders for sectioning. Structural boundaries must be defined solely through background color shifts or tonal transitions. To separate a sidebar from a main chat feed, place a `surface-container-low` section against the `surface` background. The eye is sophisticated enough to perceive the edge without a "stroke."

### Surface Hierarchy & Nesting
Treat the UI as a series of nested physical layers:
- **Base Layer:** `background` (#0e0e0e) for the global canvas.
- **Structural Zones:** Use `surface-container` (#191a1a) for secondary navigation or sidebars.
- **Active Workspace:** Use `surface-bright` (#2c2c2c) for the primary interactive focus area.
- **Input Areas:** Nest a `surface-container-lowest` (#000000) text field within a `surface-container` block to create a "recessed" effect, suggesting a void ready to be filled with thought.

### The "Glass & Gradient" Rule
To elevate the "Modern AI" feel, floating modals and popovers must use **Glassmorphism**. Use `surface-container-high` at 80% opacity with a `24px` backdrop blur. 
*   **Signature Textures:** Apply a subtle linear gradient to Primary CTAs (transitioning from `secondary` #06b77f to `secondary_dim` #00b47d) to provide a soft, bioluminescent glow that flat colors lack.

---

## 3. Typography: The Editorial Voice
Our typography balances the technical precision of **Inter** (Body) with the architectural character of **Manrope** (Display).

*   **The Display Scale:** Use `display-lg` (Manrope, 3.5rem) sparingly for "Aha!" moments or empty states. The wide apertures of Manrope convey a sense of openness and high-end tech.
*   **The Headline Scale:** `headline-md` (Manrope, 1.75rem) serves as the anchor for chat titles. It provides an authoritative, editorial contrast to the fluid AI responses.
*   **The Body Scale:** `body-lg` (Inter, 1rem) is optimized for long-form AI reading. Its neutral, high-legibility structure ensures that the "intelligence" of the app remains the focal point.
*   **Labels:** `label-md` (Inter, 0.75rem) should always be in `on_surface_variant` (#acabaa) to keep metadata unobtrusive.

---

## 4. Elevation & Depth: Tonal Layering
We achieve hierarchy through **Tonal Layering** rather than traditional drop shadows.

*   **The Layering Principle:** Place a `surface-container-lowest` card on top of a `surface-container-low` section. This "natural lift" mimics paper resting on a dark desk without the visual clutter of shadows.
*   **Ambient Shadows:** For floating elements (like a tool palette), use an extra-diffused shadow: `box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4)`. The shadow is not gray; it is a dark void that blends into the `background`.
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, it must be a **Ghost Border**: use `outline-variant` (#484848) at **15% opacity**. High-contrast, 100% opaque borders are strictly forbidden.
*   **Glassmorphism:** Use `surface_variant` with 60% opacity for floating tooltips, creating a "frosted" look that allows the underlying content to bleed through softly.

---

## 5. Components

### Buttons
- **Primary:** Gradient fill (`secondary` to `secondary_dim`). Radius: `md` (0.75rem). No border. Text: `on_secondary`.
- **Secondary:** Surface-only. Background: `surface-container-highest`. Text: `on_surface`.
- **Tertiary/Ghost:** No background. Text: `secondary`. On hover, a subtle `surface-bright` background emerges.

### Cards & Lists
**Strict Rule:** No dividers. Separate list items using the **Spacing Scale** (vertical whitespace) or by alternating `surface-container-low` and `surface-container` backgrounds.
- **Chat Bubbles:** AI responses should live on `surface-container-low` with a `lg` (1rem) corner radius. User prompts sit on `surface-container-highest` to differentiate the "voice."

### Input Fields
- **Search/Chat Input:** Use `surface-container-lowest` for the field. The focus state should not be a thick border; instead, use a subtle glow via a 1px `secondary` ghost border at 30% opacity and a soft `0 0 12px` outer glow.

### Additional Signature Components
- **The "Focus Pulse":** A small, `secondary` dot next to active AI processing tasks, using a soft breathing animation.
- **Glass Sidebars:** Semi-transparent `surface-container-low` with a heavy backdrop blur to keep the user grounded in the "Nocturnal Architect" environment.

---

## 6. Do’s and Don’ts

### Do:
- **Do** use `tertiary_container` (#e5f0c5) for highlighting AI-generated code or citations—it provides a sophisticated "parchment" contrast against the dark theme.
- **Do** embrace asymmetry. Align text to the left but allow large-scale imagery or code blocks to bleed into the right margin.
- **Do** use `primary_fixed_dim` (#d4d4d4) for body text to reduce eye strain (pure white text on pure black is forbidden).

### Don’t:
- **Don’t** use a divider line to separate the header from the content. Use a `surface` to `surface-container-low` transition instead.
- **Don’t** use sharp corners. Everything must adhere to the `DEFAULT` (0.5rem) or `lg` (1rem) roundedness to maintain the "Soft Minimalism" feel.
- **Don’t** use pure `#000000` for anything except the deepest "wells" of the UI (like the `surface-container-lowest`). Use `background` (#0e0e0e) for the general canvas.