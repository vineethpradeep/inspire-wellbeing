# Integration testing

## Done, with simulated TeamUp responses
- Provider selection, configuration validation and no fallback to sample data.
- Client headers, retries, error codes; no retry of writes.
- Response and availability mapping.
- OAuth address building, code exchange and refresh requests.
- Sample booking journeys in the browser; nothing is presented as booked.
- Service worker does not store booking or API responses.
- Mock mode makes no third-party requests.

Run: `npm run test` (94 tests) and `npm run test:e2e` (91 tests, Google Chrome).
Last run 29 November 2026: all passed.

## Not done: needs an account and approval
Nothing has been sent to TeamUp.

| Check | Expectation |
|---|---|
| Widget loads in each browser, with third-party cookies blocked | Works, or the direct link does |
| Timetable matches TeamUp, including daylight-saving dates | Same sessions and times |
| Cancelled, full, waiting list, not open, hidden counts | Correct label and button |
| Business hides data from visitors | Clear message |
| Rate limit and outage | Friendly error with link |
| Booking, cancellation, payment, membership | Completed on TeamUp, with approved test data only |
| Existing customers | Bookings and memberships unchanged |

Do not create test bookings or take payments in the live account without explicit approval.
Do not deploy until these checks pass and are approved.
