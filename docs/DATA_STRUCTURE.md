# Data structure

All content is typed (`types/content.types.ts`, `types/booking.types.ts`) and stored in
`data/mock/`. Pages receive it through `services/content/content.service.ts`.

## Content files
| File | Holds |
|---|---|
| `site-config.data.ts` | Name, description, community and existing-site addresses |
| `navigation.data.ts` | Multilevel menu (`NavEntry` > `NavItem.children`) and header button |
| `footer.data.ts` | Footer call to action, columns, legal and social links |
| `home.data.ts` | Home sections, process steps |
| `about.data.ts` | Mission, vision (pending), philosophy, values, impact, Act goals |
| `services.data.ts`, `workshops.data.ts`, `practices.data.ts` | Offer |
| `community.data.ts`, `gallery.data.ts`, `testimonials.data.ts` | Community |
| `contact.data.ts`, `business-hours.data.ts` | Contact and hours |
| `legal.data.ts`, `seo.data.ts` | Draft legal text; titles and descriptions |
| `media.data.ts` | One key per image use, with alternative text |
| `booking/*.data.ts` | Sample classes, schedule, availability, facilitators, plans |

## Key shapes

```ts
interface SectionCopy { eyebrow?; title; titleAccent?; titleEnd?; body? }
interface Service     { slug; title; summary; description[]; highlights[]; audience[]; media; status }
interface NavItem     { label; href; external?; description?; children?: NavItem[] }
interface BookingSession {
  id; title; description; startsAt; endsAt; venue; category;
  instructors[]; availability: { status; spacesLeft }; action
}
type BookingAction = { type: 'demo' } | { type: 'external'; href } | { type: 'unavailable' }
type BookingResult<T> = { ok: true; data: T; demo } | { ok: false; error }
```

## Verification status
Services, workshops and practices carry `status`: `existing-site`,
`third-party-source`, `needs-verification` or `placeholder`
([content audit](CONTENT_AUDIT.md)).

## Rules
- Testimonials are rendered only with `consentConfirmed: true`. The list is empty.
- A contact value of `null` shows "To be confirmed".
- A price of `null` is never filled with a guess.
- Sample session IDs are `<date>_<slot>`; live IDs are TeamUp event numbers.
- Times are handled in Europe/London.

## Replacing the mock
Implement `ContentService` against an API or CMS and export it as `content`. No backend,
database or paid CMS is part of this phase.

## Replacing images
`media.data.ts` has Gerwyn Steele's photographs (`own()`), stock photographs and footage
(`photo()`, `footage()`) and project drawings (`art()`). An optional `position` (CSS
`object-position`) keeps the subject in view when a picture is cropped.
Add the file to `public/assets/images/<subject>/`, point the matching key in `media.data.ts` at it,
write real alternative text, and record it in
[ASSET_ATTRIBUTION](ASSET_ATTRIBUTION.md). Keep the subject centred: the same file is
cropped to both portrait and wide frames.
