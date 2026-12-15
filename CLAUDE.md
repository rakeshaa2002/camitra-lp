# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## What this is

The public marketing site for **CA Mitra, an initiative by Arquette Digital**: Next.js 16 App Router, React 19, plain JavaScript (no TypeScript), and one global stylesheet. [README.md](README.md) documents the env variables, the page list, the form payload and what is still needed before launch. Its references to a `landing-page/` folder beside `frontend/` are out of date: this folder is the repo root.

## Commands

```bash
npm install
npm run dev      # http://localhost:3100
npm run build
npm start        # serves the build on :3100
```

There is no test suite or linter; `npm run build` is the only automated check. Node 20.9 or later.

## Architecture

### Adding or promoting a page

Which pages exist is decided in several places that must agree:

- `LIVE` in `lib/site.js`: fully written, indexable pages. It feeds the sitemap.
- `PLANNED` in `content/planned.js`: short placeholder pages, all rendered by `app/[...slug]/page.jsx` and always `noindex`.
- `PROFILE_PATHS` in `content/profiles.js`: firm and professional profiles.
- Redirects are listed twice: in `next.config.mjs` and in `REDIRECTS` in `lib/site.js`.

`link()` in `lib/site.js` checks internal links against all of these. **A path it doesn't know silently becomes its nearest known parent** (`/academy/ca-final/` → `/academy/`), dropping any query or hash. So a new page that isn't registered looks like a broken link going to the wrong page. The kit's `Btn` and `TextLink` already call `link()`; wrap `href`s yourself when using a raw `next/link`.

To replace a placeholder with a real page, add `app/<path>/page.jsx`, remove its `PLANNED` entry and add the path to `LIVE`. All URLs end with a slash.

### Forms

`FORMS` in `lib/forms.js` is the single definition of every form. The browser and `app/api/register/route.js` both run its `validate()`. `InterestForm.jsx` renders every form except `firm`. `FirmRegistration.jsx` lays out the four-step firm form by hand, so a new firm field needs three changes: `fields`, the matching entry in `steps` (which drives per-step validation), and a `field('name')` call in the component. Check its `Review` step too.

The API route hands the record to `lib/store.js`, which uses a webhook, then a local file (`.data/registrations.jsonl`, the development default), then nothing. In a production build with nothing configured, the API answers 503, so `npm start` without `.env.local` rejects every form. When posting to the API by hand, `startedAt` must be at least 3 seconds old, and the limit is 6 requests per 10 minutes per IP.

### Pages and UI

- Pages are server components that hold their own copy as arrays near the top of the file and pass them to the kit in `components/ui.jsx`. Larger shared sections are in `components/blocks.jsx`, illustrations in `components/art.jsx` and profile-page sections in `components/profile.jsx`.
- Icons are passed by name. A name missing from the `ICONS` map in `components/Icon.jsx` silently renders as `BadgeCheck`, so add it to both the import and the map.
- All styling is in `app/globals.css`, with the brand colours as variables in `:root`. The `rv` class adds the scroll-in animation.
- Metadata goes through `pageMeta()` and JSON-LD through `graph()` / `webPage()`, both in `lib/seo.js`. `pageMeta()` applies `noindex` everywhere until `NEXT_PUBLIC_ALLOW_INDEXING=true`.

## Content rules

These come from the client's content documents and run through the whole codebase:

- Never invent firms, people, credentials, statistics or reviews. `PUBLISHED_FIRMS` and `PUBLISHED_PROFESSIONALS` hold only verified, approved profiles. Leave unapproved fields empty and the page hides them.
- Sample profiles stay labelled as samples, `noindex`, out of the sitemap and without structured data.
- Say plainly what is available and what is only planned (the `Status` labels). Don't promise clients, endorsement or pricing.
- CA Mitra is not affiliated with ICAI. Keep that statement in the footer and FAQs.
- A form shows its thank-you message only after the server has saved the submission.
- Analytics events (`lib/track.js`) never carry names, emails, phone numbers or registration numbers.
- Use the logo artwork as supplied: no recolouring, stretching or effects. Illustrations are built from shapes, with no stock or AI photography.
