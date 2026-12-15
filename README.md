# CA Mitra website

The public website for **CA Mitra — an initiative by Arquette Digital**. Built with Next.js 16 (App Router), React 19, lucide-react icons and plain CSS (`app/globals.css`), using the Poppins type scale and the brand colours from the content documents.

It lives in `landing-page/`, separate from the CA Firm OS React app in `frontend/`: it has its own `package.json`, and the app's tests, build and CI don't touch it.

## Run it

```bash
cd landing-page
npm install
npm run dev        # http://localhost:3100
npm run build      # production build
npm start          # serve the build on :3100
```

Node 20.9 or later.

## Settings (`.env.local`, see `.env.example`)

| Variable | What it does |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public address used for canonical links, the sitemap and structured data. Defaults to `https://camitra.in`. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Search engines are kept out (`noindex` + `robots.txt` disallow) until this is `true`. Turn it on only after the pre-publishing checks in the content documents are done. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics 4 ID. Empty = no analytics script at all. Events carry form names, steps and counts only, never names, emails or phone numbers. |
| `NEXT_PUBLIC_CONTACT_EMAILS_LIVE` | Shows info@, support@ and partners@camitra.in on the Contact page. Leave unset until those mailboxes are active and tested. |
| `REGISTRATION_WEBHOOK_URL` | Every form submission is posted here as JSON (CRM, Zapier, Make, Google Apps Script…). |
| `REGISTRATION_WEBHOOK_SECRET` | Optional. Adds an `x-camitra-signature` header: HMAC-SHA256 of the body. |
| `REGISTRATION_STORE` | `file` keeps submissions in `.data/registrations.jsonl` on the server (the default in development). |

**In production, set `REGISTRATION_WEBHOOK_URL`.** With neither a webhook nor file storage, the forms tell visitors that registration is not open yet. They never show a success message unless the submission was saved.

### What a submission looks like

```json
{
  "ref": "CAM-FIR-20261203-0EACF0",
  "form": "firm",
  "source": "CA Mitra – List Your Firm",
  "category": "CA firm acquisition",
  "status": "New registration",
  "verification": "Pending review",
  "receivedAt": "2026-12-03T16:03:34.492Z",
  "consent": { "privacy": true, "marketing": false, "recordedAt": "…" },
  "data": { "firmName": "…", "contactName": "…", "email": "…", "...": "…" }
}
```

`form` is one of `network`, `join`, `collaboration`, `technology`, `practiceDemo`, `contact` or `firm`. The fields of each form are defined in `lib/forms.js`. The browser and the server check them with the same rules.

`/api/register` also blocks simple spam:
- a hidden field that only bots fill in;
- a minimum of 3 seconds between first typing and sending;
- 6 submissions per 10 minutes per address;
- the same email (or the same firm in the same city) within 30 days in file mode.

## Pages

| Page | Path | State |
| --- | --- | --- |
| Home | `/` | Full content |
| Technology | `/technology/` | Full content + demo request form and links to solution pages. The four brief solution pages stay out of search results until expanded. |
| CA Practice Management Software | `/technology/ca-practice-management-software/` | Full product page with an enquiry form for a personalised software demonstration. |
| Website Development | `/technology/website-development/` | Illustrative design concepts, proposed packages and timelines (need client approval), website enquiry form. |
| Android Applications | `/technology/mobile-app-development/` | Illustrative app concepts, proposed packages and timelines (need client approval), app enquiry form. |
| CA Mitra Connect | `/connect/` | Pre-launch community page: every feature labelled as planned; the form registers interest only. |
| About Us | `/about/` | Full content (founder's message, purpose, mission and vision await founder approval) |
| CA Network | `/ca-network/` | Full content + registration form |
| Join the Network | `/ca-network/join/` | Full content + membership form |
| CA Firm Directory | `/ca-network/firms/` | Full content. No firms are published yet, so it shows an empty state and clearly labelled sample cards. Filtered URLs are `noindex`. |
| List Your Firm | `/ca-network/list-your-firm/` | Full content + 4-step firm registration |
| Professional Collaboration | `/ca-network/collaboration/` | Full content + collaboration form |
| CA firm profile template | `/ca-network/firms/sample-firm-profile/` | Sample profile (marked, `noindex`, not in the sitemap) |
| CA profile template | `/ca-network/professionals/sample-professional-profile/` | Sample profile (marked, `noindex`, not in the sitemap) |
| Contact | `/contact/` | Five-section page with one enquiry form. `?topic=` (`demo`, `erp`, `website`, `app`, `connect`, `partnership`, `membership`, `listing`, `collaboration`, `digital`, `academy`, `events`, `careers`, `support`, `profile`, `privacy`) preselects the subject. Emails show only with `NEXT_PUBLIC_CONTACT_EMAILS_LIVE=true`. |
| Digital Growth, Academy, Events, Careers, Insights, Sign In, legal pages | `/digital-growth/`, … | Short pages built from `content/planned.js`. They state what is available and what is planned, and stay `noindex` until their own content is supplied. |

Redirects: `/find-a-ca/` → directory, `/request-a-demo/`, `/partner-with-us/`, `/report-profile/` → contact with the right subject.

Internal links go through `link()` in `lib/site.js`, so a link to a page that doesn't exist yet points to the nearest page that does.

## Publishing real profiles

Add verified, authorised entries to `PUBLISHED_FIRMS` / `PUBLISHED_PROFESSIONALS` in `content/profiles.js`, using the sample entries' shape. Leave out any field that isn't approved: the page hides empty fields.

Published profiles:
- are built as static pages;
- are added to the sitemap and directory;
- get `ProfilePage` + `AccountingService` / `Person` structured data.

Sample profiles never get structured data.

## Still needed before launch

- Real social profile URLs (`SOCIAL` in `lib/site.js`). The footer shows none until they are added.
- Real photography, if wanted. The site uses illustrations and a screenshot of the working demo with fictional data.
- Founder approval of the About page's founder's message, purpose, mission and vision, and the founder's real photograph (the page shows initials until then).
- Confirmation of the Technology page's status labels before commercial launch: ERP, AI, white-label licensing, security controls and deployment (content publishing note). The software must not be presented as production-ready.
- Confirmation of production readiness for the practice management software, including backend functionality, integrations, automation, security, licensing and deployment.
- Expanded Technology solution pages for accounting ERP, websites, Android apps and AI & automation.
- The full Digital Growth, Academy, Events, Careers and Insights content, and the final legal pages (privacy, terms, cookies, listing and verification policies).
- A designer's check of the header logo: it places the official icon and wordmark side by side, taken from the supplied artwork.
- A registration destination (`REGISTRATION_WEBHOOK_URL`). Then set `NEXT_PUBLIC_ALLOW_INDEXING=true`.

CA Mitra is an independent initiative by Arquette Digital and is not affiliated with the Institute of Chartered Accountants of India (ICAI). The site says so in the footer and FAQs; keep it that way.
