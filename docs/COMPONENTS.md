# Components

All visual values come from `styles/tokens/tokens.css`. The live reference for every
standard control is the **Style guide** page (`/style-guide`), reached by its address only.

## Standard controls

Each entry gives purpose, main props, states and keyboard behaviour, and one misuse.

### Button (`ui/Button`)
- Purpose: actions and prominent links. With `href` it renders a link, otherwise a button.
- Variants: `fill`, `outline`, `light` (on dark). `block` for full width.
- States: default, hover (dark sheet wipes across, star changes side), focus-visible,
  disabled, loading (`aria-busy`, "Please wait…").
- Keyboard: Enter (and Space for buttons).
- Tokens: accent, white, ink, `--radius`, `--duration-button`.
- Do not: put a Button inside a link or a link inside a Button.

### Input and Textarea (`ui/Input`, `ui/Textarea`)
- Purpose: text entry with a floating label and dashed underline.
- Props: `label`, `hint`, `error`, `required` plus native attributes.
- States: empty, focus, filled, error (tinted, text starts "Error:"), disabled.
- Accessibility: real `<label>`; hint and error linked with `aria-describedby`; required
  shows `*`, other fields show "(optional)".
- Do not: use a placeholder as the only label.

### Select (`ui/Select`)
- Purpose: choose one value from a short list.
- Props: `label`, `options`, `value`, `onValueChange`, `name`, `error`, `disabled`.
- Pattern: ARIA select-only combobox with a hidden input for form submission.
- Keyboard: arrows, Home, End, Enter or Space to open and choose, type to search,
  Escape to close, Tab chooses and moves on.
- Limitation: not a native control, so phones show this list rather than the system picker.
- Do not: use it for very long or searchable lists.

### Checkbox and RadioGroup (`ui/Choice`)
- Native inputs, styled. `RadioGroup` is a fieldset with a legend.
- Do not: use a single radio as an on/off switch.

### CalendarGrid (`ui/CalendarGrid`)
- Purpose: month grid shared by the booking calendar and date picker.
- Props: `month`, `onMonthChange`, `selected`, `onSelect`, `today`, `min`, `max`,
  `marks`, `markNoun`, `compact`.
- Keyboard: arrows by day and week, Home and End within the week, Page Up and Page Down
  by month, Enter to choose. One day is in the tab order.
- States: today (underlined), selected, with items (dots, count read aloud), unavailable.
- Do not: rely on dots alone; the count is also in each day's accessible name.

### DatePicker (`ui/DatePicker`)
- A field that opens `CalendarGrid` in a popover; value is `YYYY-MM-DD`. Past dates are
  unavailable. Escape closes and returns focus.
- Do not: use it for dates far in the past, such as a date of birth.

### FilterBar (`ui/FilterBar`)
- Toggle buttons separated by "//" (decorative, not read aloud). `aria-pressed` marks
  the current choice.
- Do not: use it to navigate between pages.

### Modal (`ui/Modal`)
- Native `<dialog>`: focus is contained, Escape closes, focus returns.
- Do not: stack dialogs.

### Badge, Accordion, States, Carousel
- `Badge`: short status in sentence case. Do not make it clickable.
- `Accordion`: `details`/`summary`; works without JavaScript. Do not hide essential
  warnings in it.
- `States`: `LoadingState`, `EmptyState`, `ErrorState`. Always say what to do next.
- `Carousel`: scroll-snap, buttons and arrow keys, never auto-plays.

## Layout
| Component | Role |
|---|---|
| `PageLayout` | Skip link, header, main, footer |
| `Header` | Floating bar that becomes full width on scroll |
| `Navigation` + `MegaMenu` | Desktop menu: primary links, nested submenu, feature card. Opens on hover or click; closes on Escape, outside click or focus leaving. Each submenu has its own button; Left arrow returns to it |
| `MobileNavigation` | Dialog sheet under the bar with a disclosure button at every level; Escape or a press outside closes |
| `Footer` | Call to action, link columns, hours, legal links |
| `Container`, `Section` | Width and tone (`page`, `cream`, `white`, `dark`) |

The menu tree is data: `data/mock/navigation.data.ts`.

## Round and menu controls
### CircleButton (`ui/CircleButton`)
- Purpose: a round icon control or link. Props: `icon`, `label` (required, read aloud),
  `size` `sm` | `md` | `lg`, `tone` `light` | `cream`, plus link or button attributes.
- Width and height come from one token, so it is always round; `sm` keeps a 44px target.
- States: default, hover, focus-visible, disabled, pressed (`aria-pressed`).
- Do not: set its width or height separately, or use it without a label.

### MenuIcon (`ui/MenuIcon`)
- Decorative bars that become a cross. The button around it carries the name.

## Media and artwork
| Component | Role |
|---|---|
| `media/BackgroundVideo` | Poster picture, plus muted looping video when the asset has footage and the visitor allows motion and data. Footage loads and plays only near the screen. The parent provides the pause button |
| `booking/session-media` | Chooses a `main` and, where one suits the subject, a `detail` picture for a session |
| `common/MediaFrame` | Ratios, and shapes `soft`, `rounded`, `capsule`, `circle` |
| `artwork/BotanicalArtwork`, `artwork/SoundRings` | Decorative drawings ([guidelines](SVG_ARTWORK_GUIDELINES.md)) |

To add video: use `footage(folder, name, alt)` in `media.data.ts`, with the poster in
`images/posters/` under the same name.

## Motion
`Reveal` (`up`, `fade`, `image`, `flip`, `zoom`), `RevealGroup`, `RiseGroup`, `ScrollScene`
(`pin`, `pass`, `enter`, `rise`, `expand`, `page`), `Marquee`, `PageTransition`, and on the
home page `PracticeShowcase`, a list whose buttons (`aria-pressed`) change the picture
([guidelines](ANIMATION_GUIDELINES.md)).

## Content components
| Component | Used for |
|---|---|
| `common/PageHero` | Page opening: `plain`, `banner`, `lead`, `giant` |
| `common/MediaFrame` | Fixed-ratio picture |
| `common/InfoTable`, `common/CheckList` | Label and value rows; ticked lists |
| `common/Notice` | Demonstration, draft and pending notes |
| `business/ServiceCard`, `ServiceDetail` | Services |
| `business/CommunityCard`, `CallToAction`, `TestimonialsSection` | Community and prompts |
| `business/EnquiryForm` | Demonstration enquiry form |

## Booking components
| Component | Used for |
|---|---|
| `BookingCalendar` | Month grid with day agenda, or week list; category filter; three months ahead; past days omitted |
| `AgendaItem`, `ScheduleRow` | One session in the calendar or on the home page |
| `SessionDetails` | Session page with live availability check |
| `AvailabilityBadge` | Availability in words |
| `BookingButton` | Demonstration dialog, TeamUp link or unavailable state |
| `MembershipCard` | Plan card |
| `BookingWidget` | Official TeamUp embed, loaded after consent, with fallback link |
| `BookingError`, `BookingSkeleton`, `DemoNotice` | States |

## Definition of done for a new component
Tokens only; default, hover, focus-visible, disabled, loading, error and empty states as
relevant; keyboard use; tested at 320px and 1920px; passes the axe checks; documented
here with at least one misuse.
