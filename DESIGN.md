# Auravell - Webflow HTML website template

## Overview

**Product:** Auravell - Webflow HTML website template
**URL:** https://auravell.webflow.io/
**Surface type:** blog
**Audience:** General readers
**Brand character:** Content-first editorial layout with a rich, diverse color palette and 4 typefaces.

### Design Principles

- Readability above all — optimise for sustained reading, not scanning.
- Content is the interface — typography and whitespace do the heavy lifting.
- Minimal chrome — navigation and UI should fade behind the content.

## Colors

| Token | Value | Role |
|-------|-------|------|
| color-6 | `#F5EDE1` | Background |
| color-5 | `#DDDDDD` | Surface |
| color-1 | `#2A2B2F` | Text Primary |
| color-2 | `#5E6068` | Text Primary |
| color-3 | `#99582A` | Accent |
| color-4 | `#D7D2C8` | Border |
| color-7 | `#FFFFFF` | Text Light |

## Typography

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

## Spacing

**Base unit:** 4px

`space-1: 1px` · `space-2: 4px` · `space-3: 5px` · `space-4: 8px` · `space-5: 12px` · `space-6: 14px` · `space-7: 16px` · `space-8: 20px` · `space-9: 24px` · `space-10: 30px` · `space-11: 32px` · `space-12: 35px` · `space-13: 40px` · `space-14: 48px` · `space-15: 64px` · `space-16: 92px` · `space-17: 108px` · `space-18: 140px` · `space-19: 146px` · `space-20: 160px` · `space-21: 164px` · `space-22: 204px` · `space-23: 256px` · `space-24: 285px`

## Shapes

**Border radius:** `radius-sm: 0px 0px 0px 8px` · `radius-md: 0px 8px 0px 0px` · `radius-lg: 0px 0px 8px` · `radius-xl: 8px` · `radius-full: 8px 0px 0px` · `radius-6: 16px` · `radius-full: 50%`

## Elevation

- **shadow-sm:** `rgba(0, 0, 0, 0.1) 0px 4px 30px 0px`

## Motion

- **duration-fast:** `all`
- **duration-fast:** `none`

## Components

- **Buttons:** 10 detected
- **Links:** 71 detected
- **Navigation:** 8 elements
- **Images:** 142 detected

## Do's and Don'ts

### Do

- Reference tokens by name, not raw values — agents and developers should use `color.text.primary`, not `#171717`.
- Define all interactive states: default, hover, focus-visible, active, disabled.
- Use the spacing scale for all padding, margin, and gap values.
- Write content in sentence case. Reserve ALL CAPS for acronyms only.
- Test every component at the smallest and largest breakpoint before shipping.

### Don't

- Do not introduce colors outside the extracted palette.
- Do not use arbitrary spacing values — stick to the scale.
- Do not mix border-radius values. Pin to the detected set (0px 0px 0px 8px, 0px 8px 0px 0px, 0px 0px 8px, 8px, 8px 0px 0px, 16px, 50%).
- Do not use full-uppercase text for body or paragraph content.
- Do not nest interactive elements (e.g. buttons inside links).
- Do not ship components without defining hover, focus-visible, and disabled states.

## Writing Tone

Informative, engaging, conversational. First person plural when appropriate.

## Authoring Workflow

When creating or updating a component guideline for this system, follow this sequence:

1. **State the intent** — one sentence on what the component does and why it exists.
2. **Map tokens** — list every color, spacing, typography, and radius token the component uses. No raw values.
3. **Define anatomy** — break the component into named parts (container, label, icon, etc.) with their token assignments.
4. **Specify states** — document every state: default, hover, focus-visible, active, disabled, loading, error, empty.
5. **Describe interactions** — keyboard, pointer, and touch behavior, including edge cases (long content, overflow, truncation).
6. **Add accessibility criteria** — write testable pass/fail checks (e.g. "focus ring must be visible at 3:1 contrast").
7. **List anti-patterns** — concrete examples of misuse with a brief explanation of why each is wrong.
8. **Close with a QA checklist** — a mechanical list of verifiable items (see Definition of Done below).

## Required Output Structure

Every component guideline produced from this system must contain these sections, in order:

1. Overview — purpose, when to use, when not to use.
2. Tokens and foundations — all referenced tokens from the tables above.
3. Anatomy and variants — named parts, variant matrix, responsive behavior.
4. States and interactions — full state table, keyboard/pointer/touch behavior.
5. Accessibility — ARIA attributes, contrast requirements, focus management, screen reader behavior.
6. Content guidelines — copy length, tone, capitalisation, placeholder text rules.
7. Anti-patterns — explicit examples of what not to build, with reasoning.

## Component Requirements

Every component built against this system must:

- Reference only tokens defined in the tables above — no hardcoded hex, px, or font values.
- Define all interactive states: default, hover, focus-visible, active, disabled, loading, error.
- Specify responsive behavior at the smallest and largest supported breakpoint.
- Handle edge cases: empty state, overflow / truncation, maximum content length.
- Include keyboard navigation (Tab, Enter, Escape, Arrow keys where applicable).
- Document ARIA roles, labels, and live-region behavior where relevant.
- Include known page component density: - **Buttons:** 10 detected
- **Links:** 71 detected
- **Navigation:** 8 elements
- **Images:** 142 detected

## Definition of Done

A component is not complete until every item below is checked:

- Renders correctly in its default state (smoke test).
- All states documented and visually verified (hover, focus, disabled, loading, error, empty).
- All visual values use design tokens — zero hardcoded values.
- Keyboard navigation works without a pointer.
- No critical accessibility violations (contrast, ARIA, focus order).
- Tested at smallest and largest breakpoint.
- Anti-patterns section lists at least one concrete misuse example.
- Documentation covers purpose, usage, props/API, and limitations.
