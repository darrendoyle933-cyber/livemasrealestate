# Livemas preview: verified source notes

Research performed 6 December 2026. The site uses only the first-party facts below plus the supplied project brief. No bathrooms, exact street address, exact house coordinates, additional property listings, statistics, testimonials, or team names are invented.

## Official Livemas sources

- Homepage: https://livemasproperties.com/ — featured 4-bedroom Old Krapa listing, price GH₵550,000, four bedrooms, services and navigation.
- Property detail: https://livemasproperties.com/property/4-bedroom-house-for-sale-at-old-krapa/ — GH₵550,000 negotiable; four bedrooms; two single-room self-contained extensions; land size 120×100 (unit not specified); comfortable living areas; secure and peaceful environment; location Old Krapa, Ejisu, Ashanti Region. No exact street address, plot pin, or bathroom count appeared on the extracted property page.
- About: https://livemasproperties.com/about-us/ — LREC commenced operation in 2022 and LivemasLink traded as an estate agent since 2020; the mission and vision on the About page are reproduced verbatim in the site data.
- Featured listings: https://livemasproperties.com/es_label/featured/ — site showed three listings at research time, but the brief asks us to feature Old Krapa and the other pages were not used in this preview data.

## Area map

- Krapa village record: https://mapcarta.com/N6037787394 — identifies Krapa as a village near Ejisu and lists OpenStreetMap node `6037787394`, latitude `6.72149`, longitude `-1.47924`.
- OpenStreetMap node: https://www.openstreetmap.org/node/6037787394 — used only for a neighbourhood-level map marker. It is not the advertised house’s exact plot coordinate. The site explicitly discloses this limitation beside the map.

## Image assets

- Original logo supplied in the repository: `logo-livemass.jpg`. A new transparent PNG was derived locally at `public/images/livemas-logo-transparent.png`; the source JPG is retained but is not used in the UI.
- Existing local property photo in the repository: `client/public/featured-old-krapa.jpg`, copied to `public/images/old-krapa-exterior.jpg` for the replacement app. Its filename identifies it as the Old Krapa feature image, but the image could not be independently matched against the official page download; confirm provenance before public production use.
- The official property page HTML links two additional image URLs under `/wp-content/uploads/2024/07/`, but direct file downloads timed out from the build environment. The implementation therefore does not substitute unrelated property images.

## Accuracy limitations

The listing provides an area but no street address or coordinates for the actual home. The map pin is explicitly approximate at village level. The preview uses browser-local storage for demo portals; it is not connected to a production database or authentication service.
