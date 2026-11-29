# UI visual audit

Date: 29 November 2026. Local production build against <https://auravell.webflow.io/>, in
Google Chrome. Method: template markup, computed styles and scripts inspected in a browser;
both sites measured by script; screenshots before and after.

## Corrections

| Area (components) | Issue before | Template reference | Correction |
|---|---|---|---|
| Hero (`HeroSection`) | Scrolled away; looping zoom | Pinned; one-off intro; picture drifts | Pinned with next section sliding over; intro sequence; page-linked drift; guide lines; 332px card |
| Header (`Header`) | 80px bar | 58px flush on phones, 68px floating from 992px | Matched; widens on scroll |
| Desktop menu (`Navigation`, `MegaMenu`) | Narrow rounded panel, circular expand buttons, padding shift on hover | Full bar width, 4px accent foot, rows with rule and turning arrow, capsule media | Rebuilt; closing wipe added; "All services" link added |
| Phone menu (`MobileNavigation`, `MenuIcon`) | Inset card, large serif links | Full-width sheet, dashed rows, bars to cross, serif sub-rows | Rebuilt |
| Spacing (`Section`, tokens) | 164px both sides everywhere; gutters 19 to 69px; 64/108px sections | 70/164px sections; 20/32px gutters | Matched; adjoining page-toned sections no longer double the gap |
| Type (tokens, globals) | Phone h1 40.7px, body 18px, h3 line height 1.2 | 38px, 16px, 1.4 | Matched; small headings no longer crowd their letters |
| Practices | No default highlight | Second column active, accent rule | Added, with rising columns |
| Picture band | Static frame | Card widens to capsule | Scroll-linked |
| Services (`ServiceCard`) | Tall cards, fade | Flip-in, rising panel, default active card | Matched |
| Corporate (`PracticeShowcase`) | Static picture | List drives sliding picture | Added, keyboard operable |
| Schedule | Fade | Row zoom, picture wipe | Added |
| Process | Rectangular link | 84px round scroll button | `CircleButton` |
| Community | Level cards | Opposite drift | Added |
| Round controls | Sizes set per component | 1:1 | `CircleButton` and size tokens; no non-square circle found on 13 pages at 390 and 1440px |
| Moving strip (`Marquee`) | On phones the words had zero width (also in the earlier version) | Words visible | Fixed, with a regression test |

### SVG masking
The template uses no SVG masks or clip paths on the pages inspected, so none was added. Shapes
are CSS ([details](SVG_ARTWORK_GUIDELINES.md)).

## Measurements

Type sizes at 390, 768, 1024, 1440 and 1920px equal the template (for example 72/79.2px h1 and
18px body at 1440px). Header box at 1440px: template and site both 1376×68 at 32, 24. Section
padding values are 70 and 164px on both; which sections drop their lower padding differs
because the content and background tones differ.

| Hero | Template | Site |
|---|---|---|
| Pinned at 1440px and 768px | Yes | Yes |
| Pinned at 390px | No | No |
| Height at 390 / 768 / 1440px | 879 / 740 / 900px | 1053 / 900 / 900px |
| Picture drift over one screen of scroll | about 20px (25px over 1100px) | about 15px at 1440 × 900 |

### Hero scroll points (percentage of one screen)

| Width | Property | 0 | 25 | 50 | 75 | 100 |
|---|---|---|---|---|---|---|
| 1440×900 | Next section top (px) | 900 | 675 | 450 | 225 | 0 |
| 1440×900 | Picture offset (px) | -108.0 | -104.3 | -100.5 | -96.8 | -93.1 |
| 768×1024 | Next section top (px) | 1024 | 768 | 512 | 256 | 0 |
| 768×1024 | Picture offset (px) | -122.9 | -118.5 | -114.1 | -109.7 | -105.3 |
| 390×844 | Picture offset (px) | -126.4 | -123.5 | -120.5 | -117.6 | -114.7 |

Scrolling back from 100 to 0 returned the same values.

## Responsive results
17 routes at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px (reduced motion): no sideways
scrolling, one h1 per page, no console errors except the expected 404 on the missing-page
test. Menus checked at 390, 1024, 1280 and 1440px.

## Before and after (`ui-audit/before`, `ui-audit/after`)

| View | Before | After |
|---|---|---|
| Hero 0% | [before](ui-audit/before/hero-000.jpg) | [after](ui-audit/after/hero-000.jpg) |
| Hero 25% | [before](ui-audit/before/hero-025.jpg) | [after](ui-audit/after/hero-025.jpg) |
| Hero 50% | [before](ui-audit/before/hero-050.jpg) | [after](ui-audit/after/hero-050.jpg) |
| Hero 75% | [before](ui-audit/before/hero-075.jpg) | [after](ui-audit/after/hero-075.jpg) |
| Hero 100% | [before](ui-audit/before/hero-100.jpg) | [after](ui-audit/after/hero-100.jpg) |
| Desktop menu | [before](ui-audit/before/menu-desktop.jpg) | [after](ui-audit/after/menu-desktop.jpg) |
| Phone hero | [before](ui-audit/before/mobile-hero.jpg) | [after](ui-audit/after/mobile-hero.jpg) |
| Phone menu | [before](ui-audit/before/mobile-menu.jpg) | [after](ui-audit/after/mobile-menu.jpg) |
| Phone submenu | [before](ui-audit/before/mobile-submenu.jpg) | [after](ui-audit/after/mobile-submenu.jpg) |
| About | [before](ui-audit/before/page-about.jpg) | [after](ui-audit/after/page-about.jpg) |
| Services | [before](ui-audit/before/page-services.jpg) | [after](ui-audit/after/page-services.jpg) |
| Service detail | [before](ui-audit/before/page-service.jpg) | [after](ui-audit/after/page-service.jpg) |
| Booking calendar | [before](ui-audit/before/page-timetable.jpg) | [after](ui-audit/after/page-timetable.jpg) |
| Contact | [before](ui-audit/before/page-contact.jpg) | [after](ui-audit/after/page-contact.jpg) |
| Gallery | [before](ui-audit/before/page-gallery.jpg) | [after](ui-audit/after/page-gallery.jpg) |

Home page sections: `home-01.jpg` to `home-16.jpg` in each folder.

## Stock photographs and video (`ui-audit/media`)
Added after the "after" set. Screenshots: [hero](ui-audit/media/hero-000.jpg),
[picture band](ui-audit/media/home-02.jpg), [phone hero](ui-audit/media/mobile-hero.jpg),
[services](ui-audit/media/page-services.jpg), [gallery](ui-audit/media/page-gallery.jpg).

- Overlays on the hero, service cards and tall page banners were darkened after text over
  the new pictures measured as low as 1.6:1. Banner headings no longer use the accent colour.
- Contrast was then measured behind the letters of text over pictures, in Chrome at 320, 390,
  768, 1024, 1440 and 1920px (hero video sampled at five moments): everything measured met
  4.5:1, or 3:1 for large text. Hover states and other browsers were not measured.
- Schedule rows now show pictures that match each session. Wing Chun shows one photograph alone.
- Footage was checked to play only near the screen, to pause on request, and not to load
  with reduced motion.

## Gerwyn Steele's photographs
Added after the stock set, with an About us profile. Contrast behind text was measured again
in Chrome at 320, 768, 1024 and 1440px on About us, Workshops, Community, Services, Gallery
and the home page: all 185 text blocks measured met the target.

## Remaining differences
- No Lenis smooth scrolling (needs a dependency and approval).
- Gerwyn Steele's photographs, stock pictures and two short clips instead of the template's
  own; some places keep original drawings (about, coaching, online resources, footer).
- One facilitator profile. No partner logos, counters or testimonials: no verified content
  exists.
- Original icons and artwork instead of the template's.
- Heroes are taller on phones and tablets (longer copy, full-screen pinned hero).
- The 1024px header is 68px; the template's is 66px.
- Pause buttons and reduced-motion layouts are additions for accessibility.
- Pill radius, two template style-guide colours and Inter's optical size standing in for Inter
  Display extend the token set in DESIGN.md.

## Not verified
Safari, Firefox, Edge, physical phones, screen readers and measured performance budgets.
The pixel comparison is by measurement and eye, not an automated image difference.
