# TeamUp API mapping

Base `https://goteamup.com/api/v2`. Headers: `Accept: application/json`,
`TeamUp-Provider-ID`, `TeamUp-Request-Mode: customer`; `Authorization: Bearer` only with a
customer's own token.

## Endpoints

| Call | Used for | Connected |
|---|---|---|
| `GET /events` (`starts_at_gte`, `starts_at_lte`, `sort=start`, `expand`) | Timetable | Yes |
| `GET /events/{id}` | Session page | Yes |
| `GET /instructors` | Facilitators | Yes |
| `GET /memberships` | Plans | Yes |
| `POST /events/{id}/register`, `/unregister`, `/join_waitlist` | Customer actions | No |

`expand`: `venue,offering_type,instructors,active_registration_status`.

## Limits applied
8s timeout; reads retried twice with 500ms backoff on network errors and 429; writes never
retried; anonymous reads reused for 60s; signed-in and write calls never cached; 100 per page,
at most 5 pages, numbered by the site so requests stay on the configured host. Documented rate
limit: 250 per minute.

## Session fields

| Website | TeamUp |
|---|---|
| `id` | `id` as text |
| `title` | `name` |
| `description` | `description`, reduced to plain text |
| `startsAt`, `endsAt` | `starts_at`, `ends_at` |
| `venue`, `category` | `venue.name`, `offering_type.name` |
| `instructors` | expanded `instructors` |
| `action.href` | `customer_url` (goteamup.com only), else Customer Site address |

## Availability, first match wins

| Condition | Status | Button |
|---|---|---|
| `status = cancelled` | cancelled | Session cancelled |
| Started, or `registrations_close_at` passed | closed | Booking closed |
| `registrations_open_at` in the future | not open | Booking not yet open |
| `suggested_action = join_waitlist` | waiting list | Join waiting list on TeamUp |
| `is_full`, or no spaces | full | Fully booked |
| 1 to 3 spaces | limited | Book on TeamUp |
| Otherwise | available | Book on TeamUp |

Spaces are `max_occupancy - attending_count`; unknown when the maximum is empty or 0, or the
count is hidden. With no trusted address the button reads "Online booking unavailable".

## Membership fields
`id`, `name`, plain-text `description`, `type`, `price.string` (otherwise unknown; never
estimated). Button "View on TeamUp", or "Online purchase unavailable".
