# Prachi Priya — Portfolio

Next.js App Router, TypeScript and CSS. This is a working application, not a standalone HTML mockup.

## Run

Install Node.js 20.9 or later. From this folder run:

```
npm install
npm run dev
```

Open http://127.0.0.1:3000. For a production build run `npm run build` then `npm start`.

## Included

- Responsive desktop/mobile layout and floating folder navigation.
- Work/life scrapbook toggle, project case studies, external project links.
- The supplied PDF at public/resume/Prachi_Priya_Resume.pdf, used by every résumé download link.
- Actual supplied professional portrait and tool logos.
- Shuffle cards, PNG card download, vCard contact download and copy email.
- A sticky-note dialog (write or doodle) and wall. Notes persist locally in this browser. There is no shared public database, moderation backend or public posting service in this version.

- Case studies at `/work/<slug>`: text and numbers in `components/cases.ts`, one shared layout in `app/work/[slug]/page.tsx`.
- `components/RideApp.tsx` draws the Chalak Ride phone screens. They are illustrations, with example places and fares.
- All text, results, cards and hobbies live in `components/data.ts`. Figures come from the résumé, except AthenaPrep users and revenue, which come from the October 2026 review.
- Colours and fonts are variables at the top of `app/globals.css`.

## Photos and content

Replace placeholders through `public/photos` and the `photos` object in `components/data.ts`. Until photos are supplied, the life section uses decorative illustrations and labelled paper cards; it does not pass stock photos off as Prachi’s own.

Venture descriptions and AthenaPrep metrics follow the supplied October startup review. Job titles follow the résumé. Metrics from different reporting dates are not combined. Project previews are screenshots of the live sites, stored as WebP in `public/work`.

The portrait was obtained from the user's own Bloom site and matches the supplied image. Tool logos are source assets/favicons. The branded planner background from the reference is not included; the planner grid is drawn in CSS.

## Stickers

Cut-outs in `public/stickers` were supplied by the site owner, some collaged on Pinterest. Check that each one is free to reuse, or replace it with an owned image.
