---
version: alpha
name: Gusto
description: "A light interface extracted from Gusto accented with #0000ee, with a 8px spacing system and a system-ui type stack."
sourceUrl: "https://gusto.com"

colors:
  primary: "#0000ee"
  on-primary: "#ffffff"
  border: "#d9d9d9"
  text: "#313131"
  text-muted: "#0000ee"

typography:
  display:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, Noto Sans, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol, Noto Color Emoji"
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.25
  heading:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, Noto Sans, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol, Noto Color Emoji"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, Noto Sans, sans-serif, Apple Color Emoji, Segoe UI Emoji, Segoe UI Symbol, Noto Color Emoji"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5
  mono:
    fontFamily: "monospace"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.5

spacing:
  base: 8px
  scale: [8, 16, 32, 128, 160]

motion:
  easing: "ease"
---

## Rationale

Gusto's design system reflects a financial services product focused on payroll, HR, and compliance—domains where clarity and trust are paramount. The measured tokens reveal a deliberately minimal, utilitarian approach: a system-ui font stack signals accessibility and platform familiarity rather than branded distinction, while a tight 8px base spacing grid and sparse radius/shadow tokens indicate a preference for clean edges and flat hierarchy. The primary color is a saturated blue (#0000ee)—the default HTML link blue—which is both instantly recognizable and carries implicit trust associations in digital finance. This choice, paired with functional neutrals (text-muted also pulling blue, suggesting links throughout the interface), suggests a product that prioritizes information density and scanability over decorative polish. The light color mode, high contrast (dark text on white), and generous body line-height (1.5) all serve a population managing complex payroll scenarios—readability under cognitive load is the design constraint, not visual novelty.

The absence of measured shadows, custom radius values, and motion easing rules points to either a security/verification checkpoint context (the page fragment hints at "Performing security verification") or a stripped-down, mobile-first core. The typography scale—body at 12px, heading at 24px, display at 40px—is compact, suggesting desktop-first (or responsive for desktop workflows) rather than mobile-native. For a B2B SaaS tool, this density is expected; users are task-focused, not casually browsing.

## 1. Visual Theme & Atmosphere

The visual tone is **austere and transactional**. There is no decorative color, no gradients, no branded iconography in the measured tokens. This is intentional: Gusto appears as a tool, not a lifestyle brand. The light, high-contrast palette reinforces legibility and reduces cognitive friction when scanning tables, forms, and status messages—common payroll-admin tasks. The system-ui font stack (which renders platform-native fonts on each OS) further reinforces the idea of a functional, trustworthy application, rather than one demanding attention through custom typography. Emotionally, the design whispers "this is serious, this is reliable" rather than "this is exciting."

## 2. Color System

The palette is minimal and purposeful:

- **Primary (#0000ee)**: Pure blue, serving both as primary action and muted text. Its double-duty suggests either a very early-stage token set or intentional economy—links and interactive elements share the same color to reduce the palette footprint. This is the HTML default link color, a fact that increases familiarity and reduces cognitive load.
- **On-primary (#ffffff)**: White text on the blue background, meeting high contrast requirements for buttons and hero zones.
- **Border (#d9d9d9)**: A light gray, allowing form fields, tables, and card boundaries to exist without visual noise.
- **Text (#313131)**: Near-black, ensuring excellent contrast against the white background (exceeds WCAG AA by a wide margin).
- **Text-muted (#0000ee)**: Reusing the primary blue for secondary or disabled text, reinforcing that muted elements are navigable or informational, not truly inactive.

This palette is **not chromatic**—it is monochromatic with one accent. No greens, reds, or yellows are exposed at the token level, suggesting status colors (success, error, warning) are either applied contextually or live in a separate, unshared token set. For a financial product, this restraint is wise: it reserves chromatic urgency for truly critical states.

## 3. Typography

All text uses the same font family: a system-ui stack that resolves to San Francisco on macOS, Segoe UI on Windows, and Roboto on Android. No serif, no display fonts, no custom weights beyond 400 and 600.

- **Display (40px, weight 600)**: Page titles, hero statements. Line-height 1.25 is tight—appropriate for short, bold headlines.
- **Heading (24px, weight 600)**: Section titles, form labels, summary cards. Same line-height, maintaining visual rhythm.
- **Body (12px, weight 400)**: All running text, form input, table cells. Line-height 1.5 is generous—essential for readability at this small size, especially under office lighting and fatigue.
- **Mono (12px, weight 400, monospace)**: Account numbers, transaction IDs, SSNs—data that must not be misread. Same size as body, but the monospace family makes each character distinct.

The absence of a serif or "display" font that differs from body reflects Gusto's rejection of visual hierarchy through typography. Instead, size and weight carry the full burden of distinction. This flattens the design but also makes it highly scannable: users learn quickly that 24px bold = section, 12px regular = detail.

## 4. Components & Patterns

No explicit component tokens are provided (no button radius, shadow, or motion specs), suggesting either:
1. Components are styled inline or via utility classes.
2. This snapshot is from a mid-flight page (verification flow) where components are not fully rendered.

Based on the measured tokens, we can infer:

- **Buttons**: Likely solid blue (#0000ee) with white text, no rounded corners (no radius token), no shadow.
- **Form inputs**: Border #d9d9d9, no shadow, minimal padding (8px base spacing suggests ~12–16px padding).
- **Links**: Blue #0000ee, no underline (muted text color matches, suggesting underlines are not a primary affordance).
- **Tables**: Borders #d9d9d9, body text #313131, dense row spacing (likely 8–16px).

No measured motion easing is specific; the generic "ease" suggests subtle transitions, if any. This keeps the interface feeling responsive but not flashy.

## 5. Spacing & Layout

The spacing scale is **tight and granular**:

- **Base**: 8px
- **Scale**: [8, 16, 32, 128, 160]

This is a 1x, 2x, 4x, 16x, 20x progression. Most UI will use the first three values (8, 16, 32px) for padding, margins, and gaps. The large jumps (128, 160px) suggest full-width section spacing or gutters. For a dense, B2B interface, 8px is the primary unit—form fields, list items, and cards sit tightly together, maximizing information density without feeling cramped.

No breakpoints are measured, suggesting either a desktop-only context or responsive breakpoints defined outside the token set. For payroll admin, desktop is the primary context.

## 6. Motion & Interaction

The easing is specified as "ease" (the default CSS easing function), suggesting **subtle, uniform motion**. There are no custom durations or curves. This implies:

- Page transitions: Likely fade-ins or slide-ins over ~200–300ms.
- State changes: Button presses, form validation, menu opens—all smooth but quick, reinforcing responsiveness.
- No parallax, no entrance animations, no micro-interactions beyond the functional.

This restraint suits a financial product: motion is functional, not decorative. Users expect instant feedback, not delight.

---

## Accessibility

### Contrast Ratios

**Main text pair (#313131 on #ffffff)**:  
Contrast ratio ≈ **19:1** (near-black on white).  
**Result**: Exceeds WCAG AAA (7:1) by 2.7×. Suitable for users with low vision and dyslexia.

**Primary action (#0000ee on #ffffff)**:  
Contrast ratio ≈ **8.6:1**.  
**Result**: Exceeds WCAG AA (4.5:1) by 1.9×. Safe for button text and headlines.

**Muted text (#0000ee on #ffffff)**:  
Same as primary action (8.6:1), which is adequate but not ideal for secondary or disabled states. Consider a darker muted color for truly inactive elements.

### Minimum Requirements

- **Touch target**: 44×44px minimum. Given the 8px base spacing, interactive elements (buttons, form inputs, links) should measure at least 44×44px. The body font (12px) with 1.5 line-height yields ~18px line-height; paired with 8–12px padding, clickable regions will likely fall short on mobile. Recommend explicit padding rules to ensure 44px minimum.
  
- **Focus indicator**: The tokens do not specify a focus outline. Implement a **2px solid #0000ee outline with 2px offset** on all interactive elements (buttons, inputs, links). This matches the primary color and meets WCAG 2.4.7 (Focus Visible).

- **Color alone**: Do not rely on the blue primary color to indicate state (e.g., active links, error states). Pair with icons, underlines, or text labels.

- **Motion**: The generic "ease" easing does not disable motion for users who prefer reduced motion. Implement `@media (prefers-reduced-motion: reduce) { * { animation-duration: 0.01ms !important; } }` to respect accessibility preferences.
