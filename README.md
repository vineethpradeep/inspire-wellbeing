# Inspire Wellbeing website

Website for Inspire Wellbeing, a movement and sound-based wellbeing organisation in Wales.
Next.js front end with mock content, a booking layer prepared for GoTeamUp, and an
installable offline fallback. The visual design follows the Auravell Webflow template
as described in [DESIGN.md](DESIGN.md) and [SKILL.md](SKILL.md).

**Status: demonstration build**, deployed at <https://inspire-wellbeing.vercel.app>.
Booking data is sample data, the enquiry form sends nothing, search engines are blocked, and
several business details still need owner confirmation
([content audit](docs/CONTENT_AUDIT.md)).

## Run it

Requires Node 20.9 or newer (built with Node 24).

```bash
npm install
```

```bash
npm run dev
```

Open <http://localhost:3210>.

The first build or dev start downloads Playfair Display, Lora and Inter from Google
Fonts and serves them from this site. Visitors make no request to Google.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Development server on port 3210 |
| `npm run build` / `npm run start` | Production build and server |
| `npm run typecheck` | Route type generation and TypeScript |
| `npm run lint` | ESLint |
| `npm run test` | Vitest unit and integration tests |
| `npm run test:e2e` | Playwright journeys, accessibility, responsive and PWA tests (port 3211, needs Google Chrome) |
| `npm run check` | Typecheck, lint, unit tests and build |

## Configuration

Copy `.env.example` to `.env.local`. Everything is read on the server; nothing uses the
`NEXT_PUBLIC_` prefix.

| Variable | Default | Meaning |
|---|---|---|
| `BOOKING_MODE` | `mock` | `mock`, `widget` or `api` ([details](docs/BOOKING_ARCHITECTURE.md)) |
| `TEAMUP_CUSTOMER_SITE_URL` | empty | Official Customer Site address (https on goteamup.com only) |
| `TEAMUP_PROVIDER_ID` | empty | Numeric provider ID, for `api` mode |
| `SITE_URL` | `https://inspire-wellbeing.org` | Canonical address |
| `SITE_INDEXABLE` | `false` | `true` only after the owner approves launch |

## Deployment
Vercel builds the `main` branch of this repository; every push to it updates the live
address above. Settings in the Vercel project: `SITE_URL`, `BOOKING_MODE=mock`,
`SITE_INDEXABLE=false`. The project is on the Hobby plan, which Vercel limits to personal or
non-commercial use ([terms](https://vercel.com/legal/terms)): move to a paid plan or another
host before this serves as the organisation's website. The live
`inspire-wellbeing.org` site and its DNS have not been changed.

## Pages

Home, About, Services (list and six detail pages), Workshops, Booking calendar
(`/timetable`) with session detail, Memberships, Account, Community, Gallery, Contact,
Privacy, Terms, Cookie preferences, Offline and a 404 page. A style guide at `/style-guide`
is for the team: it is hidden from search engines and not linked on the site.

## Documentation

| File | Contents |
|---|---|
| [ARCHITECTURE](docs/ARCHITECTURE.md) | Layers, folders, rendering, security |
| [COMPONENTS](docs/COMPONENTS.md) | Standard controls and reusable components |
| [DATA_STRUCTURE](docs/DATA_STRUCTURE.md) | Content and booking data |
| [ANIMATION_GUIDELINES](docs/ANIMATION_GUIDELINES.md) | Motion system and reduced motion |
| [DEVELOPMENT_PLAN](docs/DEVELOPMENT_PLAN.md) | Done, outstanding, design deviations |
| [CONTENT_AUDIT](docs/CONTENT_AUDIT.md) | What came from where, and what needs confirmation |
| [ASSET_ATTRIBUTION](docs/ASSET_ATTRIBUTION.md) | Every image, icon and font |
| [ASSET_SHORTLIST](docs/ASSET_SHORTLIST.md) | The approved photograph and video proposal |
| [SVG_ARTWORK_GUIDELINES](docs/SVG_ARTWORK_GUIDELINES.md) | Artwork, shapes and safety |
| [UI_VISUAL_AUDIT](docs/UI_VISUAL_AUDIT.md) | Template comparison, before and after |
| [TEAMUP_INTEGRATION](docs/TEAMUP_INTEGRATION.md) | GoTeamUp setup and limits |
| [BOOKING_ARCHITECTURE](docs/BOOKING_ARCHITECTURE.md) | Booking modes and flow |
| [API_MAPPING](docs/API_MAPPING.md) | TeamUp fields to website fields |
| [AUTHENTICATION](docs/AUTHENTICATION.md) | Sign-in approach |
| [INTEGRATION_TESTING](docs/INTEGRATION_TESTING.md) | Tests done and still needed |
| [COPYRIGHT](COPYRIGHT.md) | Ownership and licences |
