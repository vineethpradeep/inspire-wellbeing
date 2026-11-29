# GoTeamUp integration

Official methods only. Documentation checked November 2026: <https://docs.goteamup.com/> and
support.goteamup.com articles 9327575 (Customer Site address), 9327708 (website widget),
9327305 (API) and 9327526 (Customer Site setup).

**Status: not tested against a live account.** No credentials or account details have been
supplied. Use the existing business account; do not create another.

## What the owner needs to provide
1. Customer Site address from TeamUp.
2. For `api` mode: the provider ID (number at the start of that address) and confirmation that
   the plan allows API use and that any added charge is approved.
3. For future native sign-in: an OAuth client ID, redirect address and, if issued, secret.
4. Permission and a safe way to test, without real bookings or charges.

## Set up
Add the values to `.env.local` (see `.env.example`), set `BOOKING_MODE`, restart. Never use a
`NEXT_PUBLIC_` name. Start with `widget`, then try `api` on a test deployment.

## Implemented
Customer-mode reads of events, one event, instructors and memberships; mapping to site types;
pagination, timeout and retry; safe errors; widget with consent.

## Prepared but not connected to any screen
OAuth with PKCE; register, unregister and join-waiting-list calls.

## Not done
Webhooks, native checkout, payments, account area data, server-side token storage.

## Privacy
TeamUp processes booking, account and payment data as an independent service. The website
stores none of it. Before launch the privacy and cookie pages need the owner's confirmed
wording on TeamUp's role, cookies in the embedded site, lawful basis and retention (UK GDPR).
