# Development plan

## Done
Pages, component system, mock content and booking layer, GoTeamUp preparation, offline
support, search metadata, automated tests, Auravell restyle and visual refinement
([audit](UI_VISUAL_AUDIT.md)), original artwork, approved stock photographs and video,
Gerwyn Steele's photographs and profile ([record](ASSET_ATTRIBUTION.md)).

## Waiting on a decision
1. Whether to add Lenis (MIT) for the template's smooth scrolling.
2. The rest of the refinement acceptance criteria (the request was cut off at section 13).
3. Confirm the Auravell template licence and ownership terms.
4. Record Gerwyn Steele's permission, and the consent of others pictured, before publishing.

## Waiting on the owner
The list in [CONTENT_AUDIT](CONTENT_AUDIT.md), including TeamUp details.

## Next phases
1. The organisation's own photographs and logo.
2. Confirmed content and legal pages.
3. Widget mode on a test deployment; then API reading.
4. Real enquiry delivery (needs a service decision; none exists).
5. Content Security Policy, other browsers, real devices, screen readers, performance checks.
6. Owner approval, then launch with `SITE_INDEXABLE=true`. No DNS or live-site change before.

## Design deviations
See "Remaining differences" in the [audit](UI_VISUAL_AUDIT.md).

## Known loose ends
`hooks/useMemberships.ts` is not used. Nine drawings and four stock photographs are no longer used ([list](ASSET_ATTRIBUTION.md)) and can be
removed once agreed.
