# Booking architecture

GoTeamUp stays the booking system. The website never takes a booking or payment itself.

```
Pages and components
      -> services/booking/booking.queries   (safe result, server log)
      -> BookingProvider
           mock    sample data, clearly labelled
           widget  official Customer Site in an iframe
           api     integrations/teamup -> TeamUp API v2 (read), booking on TeamUp
```

## Modes (`BOOKING_MODE`)

| Mode | Timetable | Booking | Needs |
|---|---|---|---|
| `mock` (default) | Sample sessions | Demonstration dialog; nothing is booked | Nothing |
| `widget` | TeamUp's own screens | On TeamUp | `TEAMUP_CUSTOMER_SITE_URL` |
| `api` | Native pages from TeamUp data | Link to TeamUp | `TEAMUP_PROVIDER_ID`; Customer Site URL for fallback |

An invalid mode or provider stops with an error. A misconfigured live mode shows an error and
never falls back to sample data.

## Provider interface
`mode`, `isDemo`, `capabilities` (schedule and memberships: `native` or `widget`),
`customerSiteUrl`, `getWidget`, `getSessions`, `getSession`, `getInstructors`,
`getMemberships`.

## Results and errors
`queryBooking` returns `{ ok: true, data, demo }` or
`{ ok: false, error: { code, message, fallbackUrl } }`. Codes: `not_configured`, `auth`,
`permission`, `not_found`, `rate_limit`, `network`, `server`, `invalid_response`,
`validation`. Visitors see a general message; detail goes to the server log.

## Website API routes
`GET /api/booking/sessions?from&to` (at most 31 days, otherwise 400),
`/api/booking/sessions/[id]`, `/api/booking/memberships`. Responses are `no-store`.
Status: 200, 404, 429, 503 (not configured), 502 (other upstream errors).

## Widget
Loaded only after the visitor agrees (stored as `iw-booking-widget-consent` in local
storage), with a direct link at all times, a 15-second timeout and retry.

## Sample data
Weekly pattern covering available, limited, full, waiting list and cancelled. Started
sessions are closed. Venue "Sample venue"; prices unknown.

## Existing customers
Bookings, memberships, payments and accounts remain in TeamUp and are not migrated, copied or
changed.
