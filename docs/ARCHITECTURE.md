# Architecture

## Stack
Next.js 16 (App Router), React 19, TypeScript, CSS Modules with custom properties.
No UI or animation library. No database or CMS.

## Layers

```
app/ (routes)  ->  features/ (page views)  ->  components/ (reusable UI)
      |
      +-> services/content   ->  data/mock            site content
      +-> services/booking   ->  mock | widget | api  booking
                                  api -> integrations/teamup -> TeamUp API v2
      +-> services/enquiry                            demonstration only
```

- Pages read content only through `ContentService`. A CMS or API implementation can
  replace the mock without changing components.
- Booking screens read only through `BookingProvider`. Components never know which
  mode is active.

## Folders

```
inspire_wellbeing/
├─ DESIGN.md, SKILL.md, README.md, COPYRIGHT.md, .env.example
├─ docs/
├─ public/            sw.js, assets/images/
├─ src/
│  ├─ app/            routes, API routes, metadata, icons, manifest
│  ├─ features/       about, booking, community, contact, customer-account,
│  │                  gallery, home, legal, memberships, services, style-guide,
│  │                  timetable, workshops
│  ├─ components/     ui, layout, motion, media, artwork, common, business, booking
│  ├─ services/       content, booking, enquiry
│  ├─ integrations/teamup/
│  ├─ data/mock/      typed content and sample booking data
│  ├─ hooks/  types/  utils/  config/  constants/
│  └─ styles/         tokens, themes, globals, animations
└─ tests/             unit, integration, e2e
```

## Rendering
| Route | Rendering |
|---|---|
| Most content pages, service details | Static |
| Home | Static, refreshed every 5 minutes (upcoming sessions) |
| Booking calendar, session detail, memberships, account, contact, style guide | Server rendered on request |
| `/api/booking/*` | Server, `Cache-Control: no-store` on responses |

Client components are used only where there is interaction or motion. Helpers shared by
server and client live in `utils/`, never in a `'use client'` module.

## Styling
`styles/tokens/tokens.css` is the only source of colour, type, spacing, shape, shadow and
motion values. `themes/theme.css` defines the page, cream, white and dark tones.
Breakpoints: 480, 768, 992, 1280, 1440 and 1920px; the desktop menu starts at 1200px.

## Security and privacy
- TeamUp settings are server-only; modules that use them import `server-only`.
- TeamUp addresses must be https on goteamup.com.
- The website has no password field and stores no card or customer data.
- Headers: `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`,
  `Permissions-Policy`. A Content Security Policy is not yet configured.
- No analytics. In mock mode, pages make no third-party requests.
- The only stored preference is the visitor's choice to load the booking widget.

## Progressive web app
`app/manifest.ts` and `public/sw.js`. The service worker keeps the offline page, static
assets (including resized copies of the site's pictures) and a few public pages. It does
not store video or answer range requests. It ignores API requests, requests with an Authorization
header and other origins, and never saves booking, account or contact pages. Bump
`VERSION` in `sw.js` when files in `public/assets/` change. It registers in production
builds only.
