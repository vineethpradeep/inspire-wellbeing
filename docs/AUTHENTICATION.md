# Authentication

**The website has no sign-in today.** Customers sign in, register and manage bookings on
TeamUp. The site has no password field and stores no card or customer data.

## Prepared flow (`integrations/teamup/teamup.auth.ts`)
OAuth 2.0 authorisation code with PKCE (S256), server-side only.

- Authorise: `https://goteamup.com/api/v2/auth/oauth/authorize`
- Token: `https://goteamup.com/api/v2/auth/oauth/token`
- Refresh: `{base}/auth/refresh_access_token`
- Scope: `read_write provider:{id}`; client secret sent only if configured
- Refresh tokens work once; the new one must replace the old

No route calls this code.

## Before enabling it
1. Owner approval and TeamUp-issued client details.
2. Sign-in and callback routes that check `state` and the PKCE verifier.
3. Tokens kept server-side, referenced by an encrypted, `HttpOnly`, `Secure`, `SameSite`
   cookie. Never in local storage, logs or the service worker cache.
4. Sign-out, expiry, refresh failure and CSRF protection for any write.
5. Least privilege, and a review of whether `read_write` is needed.
6. Updated privacy and cookie pages, and tests with an approved test customer.
