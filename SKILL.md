---
name: design-system-auravell-webflow-html-website-template
description: >
  Apply the Auravell - Webflow HTML website template design system when building or updating UI.
  Use when creating components, choosing colors or typography,
  or reviewing designs for blog interfaces.
---

# Auravell - Webflow HTML website template — Design System Skill

## When to Use

- Building new UI components for Auravell - Webflow HTML website template.
- Reviewing or updating existing component styles.
- Choosing colors, typography, or spacing for blog pages.
- Checking designs against the extracted token set.

## Context

- **Product:** Auravell - Webflow HTML website template — https://auravell.webflow.io/
- **Surface:** blog
- **Audience:** General readers
- **Character:** Content-first editorial layout with a rich, diverse color palette and 4 typefaces.

## Tokens

### Colors

| Token | Value | Role |
|-------|-------|------|
| color-6 | `#F5EDE1` | Background |
| color-5 | `#DDDDDD` | Surface |
| color-1 | `#2A2B2F` | Text Primary |
| color-2 | `#5E6068` | Text Primary |
| color-3 | `#99582A` | Accent |
| color-4 | `#D7D2C8` | Border |
| color-7 | `#FFFFFF` | Text Light |

### Typography

**Font stack:** Playfair Display, Lora Variablefont Wght, Interdisplay, webflow-icons

| Level | Size | Usage |
|-------|------|-------|
| text-xs | 12px | Captions, metadata |
| text-sm | 16px | Labels, secondary text |
| text-base | 18px | Body text (default) |
| text-lg | 20px | Subheadings, emphasis |
| text-xl | 24px | Section headings |
| text-2xl | 32px | Section headings |
| text-3xl | 46px | Section headings |
| text-4xl | 60px | Section headings |

**Weight scale:** 400
**Line heights:** 66px · 55.2px · 22.4px · 28px · 17.6px · 16.8px · 33.6px · 41.6px · 19.8px · 16px

### Spacing

**Base unit:** 4px

`space-1: 1px` · `space-2: 4px` · `space-3: 5px` · `space-4: 8px` · `space-5: 12px` · `space-6: 14px` · `space-7: 16px` · `space-8: 20px` · `space-9: 24px` · `space-10: 30px` · `space-11: 32px` · `space-12: 35px` · `space-13: 40px` · `space-14: 48px` · `space-15: 64px` · `space-16: 92px` · `space-17: 108px` · `space-18: 140px` · `space-19: 146px` · `space-20: 160px` · `space-21: 164px` · `space-22: 204px` · `space-23: 256px` · `space-24: 285px`

### Shapes

**Border radius:** `radius-sm: 0px 0px 0px 8px` · `radius-md: 0px 8px 0px 0px` · `radius-lg: 0px 0px 8px` · `radius-xl: 8px` · `radius-full: 8px 0px 0px` · `radius-6: 16px` · `radius-full: 50%`

### Elevation

- **shadow-sm:** `rgba(0, 0, 0, 0.1) 0px 4px 30px 0px`

### Motion

- **duration-fast:** `all`
- **duration-fast:** `none`

## Component Inventory

- **Buttons:** 10 detected
- **Links:** 71 detected
- **Navigation:** 8 elements
- **Images:** 142 detected

## Constraints

### Always

- Use tokens from the tables above — do not introduce new values.
- Include hover, focus-visible, and disabled states for interactive elements.
- Follow the 4px spacing grid.
- Meet WCAG 2.2 AA contrast minimums.

### Never

- Do not introduce colors outside the extracted palette.
- Do not use arbitrary spacing values — stick to the scale.
- Do not mix border-radius values. Pin to the detected set (0px 0px 0px 8px, 0px 8px 0px 0px, 0px 0px 8px, 8px, 8px 0px 0px, 16px, 50%).
- Do not use full-uppercase text for body or paragraph content.
- Do not nest interactive elements (e.g. buttons inside links).
- Do not ship components without defining hover, focus-visible, and disabled states.

## Tone

Informative, engaging, conversational. First person plural when appropriate.

## Authoring Workflow

When creating or documenting a component for this system:

1. State intent — one sentence on purpose.
2. Map tokens — list every token the component uses.
3. Define anatomy — named parts with token assignments.
4. Specify states — default, hover, focus-visible, active, disabled, loading, error, empty.
5. Describe interactions — keyboard, pointer, touch, edge cases.
6. Add a11y criteria — testable pass/fail checks.
7. List anti-patterns — concrete misuse examples.
8. Close with the Definition of Done checklist.

## Output Structure

Component guidelines must contain, in order:

1. Overview (purpose, when to use, when not to use)
2. Tokens and foundations
3. Anatomy, variants, responsive behavior
4. States and interactions
5. Accessibility (ARIA, contrast, focus, screen reader)
6. Content guidelines (copy rules, tone)
7. Anti-patterns with reasoning

## Component Requirements

- Reference only tokens from the tables above.
- Define all states: default, hover, focus-visible, active, disabled, loading, error.
- Handle edge cases: empty, overflow, truncation, max content.
- Include keyboard navigation behavior.
- Document ARIA roles and labels.

## Definition of Done

- Default state renders (smoke test).
- All states visually verified.
- Zero hardcoded visual values — tokens only.
- Keyboard navigation works without pointer.
- No critical a11y violations.
- Tested at min and max breakpoint.
- At least one anti-pattern documented.
- Purpose, usage, and limitations documented.
