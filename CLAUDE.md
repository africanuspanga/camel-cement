@AGENTS.md

# Camel Cement — Project Handover

Last updated: 11 December 2026.

This file is the single source of truth for where the project stands. Read it
before starting work. Update it when you finish a meaningful chunk.

**Starting a new session?** Read *Last session* immediately below first, and
work through its **Start here** list in order (migration 0005 first). The
design round further down explains a brand reversal (green) that earlier rounds
argued against.

---

## What this is

Marketing and commerce website for Camel Cement (a brand of **Amsons Industries
(T) Ltd**, part of Amsons Group), Tanzania. Next.js 16 App Router, React 19,
Tailwind v4, shadcn/ui, Supabase (Postgres + Auth + Storage), deployed on Vercel.

- Public site under `app/(site)`
- Staff dashboard under `app/admin`
- Customer accounts under `app/(site)/account`

**Read `AGENTS.md` first** — this is not the Next.js you may remember. Check
`node_modules/next/dist/docs/` before writing framework code.

---

## Pricing switch — 14 December 2026 (uncommitted on `final-review`)

The client asked to hide all prices because cement prices in Tanzania change
daily. Customers still add bags to the cart and send order requests.

- Switch: **Admin → Products → "Prices on the website"**
  (`components/admin/products/price-visibility-card.tsx`, action
  `setPricesVisible` in `lib/admin/pricing-actions.ts`).
- Stored as `show_prices` **inside the existing `cement_price_tzs` setting's
  JSON**, so the public read policy from migration 0003 already covers it and
  no migration is needed. `updateBagPrice` keeps the flag when it writes.
- **Hidden unless `show_prices` is exactly true.** A missing value, a failed
  read or no Supabase all mean hidden. Re-running `seed-extras.ts` resets the
  setting, so prices go back to hidden.
- Public pages read **`getPublicPrices()`** (null while hidden), never
  `getProductPricesTzs()` directly. Hidden means: no price on cards or product
  pages, no Offer in Product JSON-LD, the cart shows bags and weight with a
  "Send Order Request" button instead of a subtotal and "Pay Now", and the AI
  assistant is told never to state a price.

## Last session — 11 December 2026 (final review, analytics, new bags)

**Everything is merged to `main` and live** on www.camelcement.com. Working
branch `final-review` matches `main` apart from this handover. Vercel deploys
automatically on every push to `main` (project `rhotia-finanace/camel-cement`;
it reports a "Vercel" status on the GitHub commit, readable with
`gh api repos/africanuspanga/camel-cement/commits/<sha>/statuses`).

| Commit on main | What shipped |
|---|---|
| `3f2fbd2` (from `bc971e9`) | Analytics, card audit, event story, old-bag stills replaced, favicon, speed |
| `b4711fa` (from `4e8b031`) | "How to Choose" uses the studio lineup of all seven bags |
| `cf508ba` (from `68b247f`) | "Grades Explained" and "Storage Mistakes" use clean renders too |

### Start here next session

1. **Apply migration 0005** (blocking; details below). Then open the live site
   on a phone, wait a minute, and check Admin → Analytics shows the visit.
2. **Run PageSpeed** (https://pagespeed.web.dev) on the live homepage, mobile
   and desktop. It could not run on 11 Dec (Google API quota). Note the scores
   here.
3. **Check mobile visually.** Still never done in a real narrow viewport (the
   Chrome extension cannot resize the window). Use Chrome DevTools device mode.
4. **Client decisions** to chase (see *Still open* at the end of this section).
5. Optional tidy-up: `npm uninstall motion react-use-measure` (unused now);
   set `ANALYTICS_SALT` in Vercel (setting it later changes visitor ids once,
   which only splits one day's unique-visitor count).
6. The 29 November list further down is still open (Search Console, GA4 key
   events, cookie consent, OpenAI budget, firewall rate limits, direct-to-
   storage uploads, replace `xlsx`, function region, 4 broken gallery rows).

### ⚠️ Blocking: apply migration 0005

Admin → Analytics reads `public.web_analytics_report()` from
**`supabase/migrations/0005_web_analytics.sql`**, which is **not applied yet**
(the Supabase CLI token in `.env.local` was rejected: "Invalid access token").
Apply it with `npx supabase login`, then the push commands under *Database*,
or paste the file into the Supabase SQL editor. It was tested against a local
Supabase Postgres: correct figures for staff, refused for non-staff and anon.

Until it is applied, the live site is fine for visitors, but: the analytics
page and the overview strip show a "not switched on yet" notice, **no visits
are being recorded**, and every page view logs `[analytics] insert failed`
in the Vercel function logs (the insert names columns that do not exist yet).

### Web analytics (first-party, cookieless)

- Browser: `components/site/page-view-tracker.tsx` (in the site layout) sends a
  page view per pathname; `trackEvent()` in `lib/analytics.ts` now sends every
  conversion to **both** GA4 and `/api/analytics`. `ContactClickTracker` is
  mounted whether or not GA is configured.
- Collector: `app/api/analytics/route.ts` + `lib/web-analytics.ts`. Always
  answers 204. **Records only when `VERCEL_ENV=production` or
  `ANALYTICS_COLLECT=1`**, so previews and `next dev` never pollute the live
  figures. **`.env.local` points at the live database**, so setting
  `ANALYTICS_COLLECT=1` locally writes test visits into the client's real
  figures. Bots, `/admin`, `/api` and `/auth` are skipped. A visitor is an HMAC
  of date + IP + user agent (salt `ANALYTICS_SALT`, falling back to the service
  role key); no IP or user agent is stored, and ids change daily.
- Dashboard: `app/admin/(dashboard)/analytics/page.tsx` →
  `components/admin/traffic-section.tsx`, data shaped in `lib/admin/traffic.ts`
  (source names, product names, contact-action labels). The overview page has
  a "Website traffic" strip. Days are Africa/Dar_es_Salaam.
- The dashboard was checked only with sample figures on a temporary local
  page. The real admin was not opened: the only staff login is a production
  credential, so a person signs in, not an agent.
- A new `generate_lead` form value needs a row in `ACTIONS` in
  `lib/admin/traffic.ts`, or it will not show on the dashboard.

### Card audit ("AI tells")

- `FeatureRows` items no longer take an `icon` (47 removed). Do not add them
  back. Link grids use `components/site/link-rows.tsx` (rule, title, arrow, no
  box) instead of icon-chip tiles.
- Product card: flat tint stage, sentence-case type line, one "Best for" line,
  shadow-only hover. `KpiCard` lost its green icon chip; `icon` is optional.
- Testimonials render nothing when the table is empty (the hard-coded sample
  set is only for a site with no Supabase).

### Content and images

- New story: `camel-cement-customer-appreciation-cocktail` (event 1 Dec, dated
  2 Dec because the copy says "yesterday"). `Article.gallery` renders extra
  photos under the text. Source photos: the client's WhatsApp images of
  5 Dec in `~/Downloads`.
- **No old-bag stills remain.** The **hero video still shows the old kraft
  bags; the client said that is fine** (also used by the Gallery "brand film").
- The three Product Guidance / Quality articles use **clean renders built from
  `public/products/*.png`**, not photos: `new-range-lineup.jpg` (How to
  Choose), `new-range-grades-split.jpg` (32.5 pair apart from the five 42.5),
  `new-range-group.jpg` (Storage Mistakes). Each keeps every bag inside the
  middle 90% of the width, because 16:10 news cards crop the sides of these
  16:9 images. Bags overlap with the left neighbour on top, so overlaps hide
  only the side panel, never the product name.
- Event photos are used on the story itself, About
  (`public/about-new-range-unveiling.jpg`) and three new Gallery items.
- Share images in `public/og/news/` were regenerated for all four changed
  articles. A new article needs one (1200×630, under 250 KB).
- Favicon and app icons were redrawn from the camel in the Camel Oil vector
  logo the client supplied (same yellow camel as the Camel Cement lockup).
- For Amsons' main website the client was given three landscape PNGs of the
  new range (in `~/Downloads`, "Camel Cement new bags 1–3"): lineup on white,
  group on light grey, brand black with the Camel Cement | Amsons lockup.

### Speed

- The homepage logo strip is a CSS marquee (`.logo-marquee` in `globals.css`);
  the `motion` slider it replaced cost ~42 KB gzipped JS. Homepage JS is now
  ~253 KB gzipped, most of it the React/Next baseline.
- **Never put an entrance animation on a page's LCP element.** The hero `<h1>`
  faded in and held LCP back ~0.6 s; local production measurement went from
  1.2 s to 0.47 s (CLS 0).
- All major search and AI crawlers (Googlebot, bingbot, GPTBot, OAI-SearchBot,
  ChatGPT-User, ClaudeBot, PerplexityBot) got 200s from the live site on
  11 December; the new story is in the sitemap, `/llms.txt` and Article JSON-LD.

### Working locally

- Start dev with `npx next dev -p 3100 -H 127.0.0.1`. On `localhost` Chrome
  failed to load the page, and Next blocks its dev assets for hostnames it was
  not started on (pages then never hydrate and look broken). Port 3000 belongs
  to another project.
- The "1 Issue" hydration warning in dev comes from the Grammarly extension,
  not the site.

### Still open from this round (client decisions)

- Home testimonials are July sample data shown with Google badges, star ratings
  and a 4.7 aggregate; their quotes use old grade names. Remove, or replace
  with real reviews.
- Careers lists seeded sample vacancies whose text says they are samples; they
  closed on 8 August but are still listed.
- "SupaImara" can read as "Supalmara" in Manrope (capital I vs l).

---

## Previous session — 29 November 2026 (pre-launch technical round)

Branch **`prelaunch-checklist`**, uncommitted when the session ended (commit and
push only on request). Design round 2 *was* merged to `main` and is live. The full
audit, item by item, is in **`docs/prelaunch-checklist-2026-11.md`**, the record
of the "Pre-Launch Checklists" pack (01–08). Read that file for what is open.

### What changed, and the rules it creates

- **Public pages are prerendered now.** They used to render on every request
  because public data was read through the cookie-aware client. Public reads now
  go through **`createPublicClient()` in `lib/supabase/public.ts`** (anonymous, no
  cookies). **Never** use it for user-specific data. `/order` and `/account` keep
  `lib/supabase/server.ts`. Run `npm run build` and check the route table:
  home, products, quality, projects, dealers and careers should be `○` or `●` with
  a 5-minute revalidate, not `ƒ`.
- **Every admin write that changes a public page must refresh it.** Use the
  helpers in **`lib/admin/revalidate.ts`** (`revalidatePricedPages`,
  `revalidateCareersPages`, `revalidateDealerPages`) or `revalidatePath`. Miss one
  and the change only shows up after 5 minutes.
- **Page metadata goes through `pageMetadata()` in `lib/metadata.ts`.** It builds
  the canonical URL, the title (adding "| Camel Cement" only if missing), Open
  Graph, the Twitter card and the share image together. Next merges metadata
  shallowly, so a page that hand-writes `openGraph` silently drops the share image.
- **The canonical origin is `site.url` (`https://www.camelcement.com`)**, fixed
  in code. `NEXT_PUBLIC_SITE_URL` is no longer read; the Vercel value was wrong
  (`http://camelcement.com`) and had broken the sitemap and robots.txt.
- **Content inside tabs and accordions must stay in the HTML.** Radix unmounts
  closed panels, which hides them from Google and AI crawlers. The product tabs
  use `forceMount` plus `data-[state=inactive]:hidden`; the FAQ uses native
  `<details>`.
- **tailwind-merge does not dedupe across variants.** `h-auto` cannot override
  the shadcn base `group-data-horizontal/tabs:h-8`; the override must carry the
  same variant. That bug broke the product tabs on phones.
- Share images live in `public/og/` (default, `products/<slug>.jpg`,
  `news/<slug>.jpg`). New products and articles need one. Keep each under 250 KB
  (WhatsApp). Icons come from the file convention (`app/icon.png`,
  `app/apple-icon.png`, `app/favicon.ico`) plus `app/manifest.ts`.
- **Hero video:** `public/videos/hero-v2.{webm,mp4}` plus `hero-poster.jpg`,
  rendered by `components/home/hero-video.tsx`. `/videos/*` is cached for a year,
  so **give a replacement a new filename**. The old `hero-background.mp4`
  308-redirects to `hero-v2.mp4` because a gallery row still uses that URL.
- **GA4 events** go through `trackEvent()` in `lib/analytics.ts`; contact links
  are tracked by `components/site/contact-click-tracker.tsx`.
- Next.js is on 16.4.6. Security headers are set in `next.config.ts`. `/llms.txt`
  is generated from `lib/products.ts` and `lib/articles.ts`.
- Job applications are capped at 4 MB for both files together, because Vercel
  rejects request bodies over 4.5 MB.

### Open, needing the client or a dashboard

Details are in the checklist doc. In short:
- Fix the 4 broken gallery rows in Admin → Gallery.
- Verify Google Search Console and Bing Webmaster Tools, and submit the sitemap.
- Mark the GA4 Key events.
- Decide on cookie consent.
- Set an OpenAI budget and Vercel Firewall rate limits.
- Move the admin uploads to direct-to-storage uploads (needs a supervised test).
- Replace `xlsx`.
- Pin the function region next to the Supabase region.
- Run PageSpeed on the live site after deploy.

---

## Previous session — 18 August 2026 (design round 2)

Branch **`design-round-2`**, commit `4a8060f`, pushed to GitHub. **Not merged to
`main`** — merging fires a production deploy and that was left as the client's
call. PR: `https://github.com/africanuspanga/camel-cement/pull/new/design-round-2`

### Why this round happened

The site was shown to the Amsons marketing team. Their verdict: they liked the
overall design, the copy was signed off as final, but

1. the cards "look too well designed… it smells like AI generated",
2. they wanted **some green back — around 15%** — without looking like the
   Amsons Group site, and
3. no content or copy changes.

They then supplied their official colour sheet: `#06773d` green · `#fcaf17`
yellow · `#231f20` black · `#949599` grey.

### The finding that reframed the whole job

Before touching any design, a browser audit turned up a live bug: **every
section heading on the site was rendering at 17px regular instead of 40px bold.**

`cn()` is `twMerge(clsx(...))`. tailwind-merge did not know the custom type
utilities declared in `globals.css`, so it classified `text-h2` / `text-lead` /
`text-eyebrow` / `text-h3` / `text-label` as colour classes and **dropped them
whenever a real colour class shared the same call**. `SectionHeading` does
exactly that, so 46 sections lost their headings, every eyebrow lost its caps
and tracking, and every lead paragraph shrank to body size.

With no hierarchy below the hero, the cards were the only weight left on the
page. **The client's "the cards dominate" was a correct read of a broken page,
not a card problem.** Fixing this was the single largest visual change in the
round. See *The bug that mattered more than the palette* below.

### What was done

- **Type hierarchy repaired** — `lib/utils.ts` registers the custom type
  utilities as their own tailwind-merge class group. Verified that genuine
  conflicts (`text-sm text-base`) still collapse correctly.
- **Green reinstated** on the client's `#06773d`, separated from Amsons by
  **role, not shade** — see the next two sections for the rules.
- **The icon-chip card retired** from 19 feature grids, replaced by
  `components/site/feature-rows.tsx`. The client explicitly approved removing
  the boxes entirely rather than restyling them.
- **Product card rebuilt** — `components/site/product-card.tsx`. Bag on a stage
  tinted with its own artwork colour, strength class set large in that colour,
  `bestFor` split into scannable chips, and the two competing pills reduced to
  one primary action plus text links.
- **Corner radii collapsed onto one ladder** — 62 `rounded-[18px]` /
  `rounded-[24px]` literals replaced; shadows flattened so elevation only
  happens on hover.
- **Grid orphan fixed** — seven products in a three-column grid stranded the
  last card, so the grid opens to four columns at `xl` (4 + 3).
- **Duplicate eyebrow fixed** — "Quality You Can Build On" appeared above two
  different home sections; the second is now "Standards and Certification".
  This is the *only* copy string that changed in the entire round.
- **Google Analytics** — `NEXT_PUBLIC_GA_ID=G-TJG6KE2W0Z`. The wiring already
  existed (`@next/third-parties` in `app/layout.tsx`); only the value was
  missing.
- **Client report** — `docs/camel-cement-design-update-report.pdf`, generated by
  `scripts/build-design-report-pdf.tsx`, written in simple English for the
  marketing team.

### Verified

`npm run typecheck`, `npm run lint` and `npm run build` all clean. All 13 public
pages returned 200 and were opened in a browser. The GA tag was confirmed in the
served HTML.

### Not verified, and honest about it

**Mobile was not checked visually.** The Chrome extension reported successful
window resizes but the viewport stayed at 1680px, so the responsive behaviour
was checked by reading the classes instead (mobile-first, single column at base,
no fixed widths introduced). **Open a real narrow viewport early next session.**

### Left for someone else

- `NEXT_PUBLIC_GA_ID` must be added to the **Vercel project settings**, or the
  tag records nothing in production. `.env.local` is gitignored.
- The branch still needs merging to `main`.
- The projects grid still repeats the same delivery-truck photograph across
  cards. That is an asset problem — project photography is still on the client
  chase list below — not a code one.

---

## Brand palette — current

> **History, so the swings make sense.** The site was originally green. In early
> August 2026 green was stripped out entirely, because using it as *chrome* made
> the subsidiary read as the holding company — the brand team's original
> objection. On 18 August the marketing team asked for green back at ~15% and
> issued their official colour sheet. So green returned, but **only in the roles
> that never caused the problem**. Green as chrome is still wrong and still
> banned; see the next section for exactly where the line sits.

Green is also the **Amsons Group** mark's colour. Using it as Camel Cement's
chrome made the subsidiary read as the holding company, which is exactly what
the brand team objected to. Open `public/logo.png`: the Camel Cement lockup is a
yellow camel, a near-black wordmark and a grey tagline — no green in the
lockup itself.

| Role | Token | Hex |
|---|---|---|
| Leads — surfaces, buttons, type, sidebar | `camel-black` | `#231f20` |
| Accents — active states, hero CTA, the camel | `camel-yellow-500` | `#fcaf17` |
| Structure — surfaces, borders, secondary text | `concrete-*` ramp | `#949599` at 500 |
| Trust — eyebrows, rules, ticks, anchor bands | `camel-green-500` | `#06773d` |

Roughly 55% grey / 20% black / 15% green / 10% yellow. Source of truth is
`app/globals.css`; the full rationale and every step of the ramps is in
`docs/camel-cement-design.md` §4.

**The one rule that will bite you:** `#fcaf17` is **1.9:1 on white**. It can never
carry text on a light surface and never takes white text. Pair it with
`camel-black` (8.7:1). If you need warm *text* on white, that is
`camel-yellow-800` `#9a6600` (4.9:1) — nothing lighter passes. Likewise
`concrete-500` is 3.0:1 on white: borders and icons only, never body copy. The
lightest grey that passes AA as text on white is `concrete-600`.

Also green, and unrelated to brand chrome — do not "tidy" these away:

1. **PowerCrete's product colour** (`--color-product-powercrete: #0b7a3b`). The
   bag is green. All seven product colours come from the artwork and are product
   identity, not site chrome.
2. **`--color-success`** and `--color-error` red. Users read these as meaning,
   not branding.
3. **The WhatsApp button.** That is WhatsApp's brand asset, not ours.

Fixed en route, since the sweep surfaced them: `text-camel-black` was used 21
times but never defined (every yellow CTA had no text colour of its own), and
`text-concrete-700` / `-900` referenced steps that did not exist.

---

## Green — the rule that keeps us off the Amsons site

`camel-green-*` exists again, keyed on the client's `#06773d`. Their green and
the Amsons green **sit close in hue**, so shade alone cannot tell the two brands
apart. **The separation is made by role** — this is the line to hold:

| | Amsons Group | Camel Cement |
|---|---|---|
| Header | dark green bar | **camel-black** |
| Hero | full-bleed flat green field | black / photographic |
| Primary CTA | green pill | **yellow or black pill** |
| Green's job | the surface itself | ink, rules, ticks, one anchor band |
| Contrast on white | ~3.6:1 — fill only, fails AA | **5.65:1 — real text** |

Where green now lives: section eyebrows and their dash (`SectionHeading`), the
rule above every `FeatureRows` item, tick marks, product application chips, icon
chips, the footer's top rule, and **one `<Section surface="green">` anchor band
per page** (`camel-green-800`, 12.9:1, white text, yellow CTA).

Adding a second green band to a page, or greening the header, undoes the whole
argument. Don't.

---

## The bug that mattered more than the palette

`cn()` is `twMerge(clsx(...))`. tailwind-merge did not know the custom type
utilities in `globals.css`, so it filed `text-h2` / `text-lead` / `text-eyebrow`
/ `text-h3` / `text-label` under `text-color` and **dropped them whenever a real
colour class appeared in the same call**.

`SectionHeading` does exactly that. The result: all 46 section headings across
the site rendered at **17px regular instead of 40px bold**, every eyebrow lost
its uppercase and letterspacing, and every lead paragraph shrank to body size.
The page had no hierarchy below the hero, which is why the cards read as
overbearing — they were the only weight left on the page.

`lib/utils.ts` now declares those utilities as their own tailwind-merge class
group. **If you add a new `text-*` typography utility to `globals.css`, add it to
that list too**, or it will vanish the same silent way.

---

## What shipped in the earlier August 2026 round (content round)

This is the round *before* the design round logged at the top: the product
range, pricing, customer accounts and the copy rewrite. Still current — the
design round changed how these look, not what they do.

Driven by the client's `WEBSITE REVIEW NOTES.docx` plus a follow-up meeting.
Everything below is done, builds clean, and was verified in a browser.

### Product range — rebuilt twice, now SEVEN products

The range moved from 4 grades → 5 (adding OPC) → **7 branded products** when the
client supplied new bag artwork (`design-assets/bag-artwork/`, moved out of `public/` so it is not deployed).

| Product | Grade | Cement type (from the bag) |
|---|---|---|
| PowerCrete | 32.5N | Portland Composite, CEM II / C-M 32.5N |
| PowerCem | 32.5R | Portland Composite, CEM II / C-M 32.5R |
| SupaImara | 42.5N | Portland Composite, CEM II / B-M 42.5N |
| DuraStone | 42.5N | Portland Composite, CEM VI (S-L) 42.5N |
| Ngamia | 42.5N | **Ordinary Portland**, CEM I 42.5N |
| ImaraPlus | 42.5R | Portland Composite, CEM II / B-M 42.5R |
| Duramax | 42.5R | Portland Composite, CEM VI (S-L) 42.5R |

- Source of truth: `lib/products.ts`. Bag artwork copied to `public/products/<slug>.png`.
- `LEGACY_PRODUCT_SLUGS` in the same file redirects old URLs (`/products/42-5n`
  etc.) via `permanentRedirect` in `app/(site)/products/[slug]/page.tsx`.
- Three products share grade 42.5N and two share 42.5R, so **`grade` is no longer
  a unique key** — always key off `slug`.
- Product colours are CSS tokens in `app/globals.css` (`--color-product-*`).
- `scripts/seed-content.ts` upserts products AND deletes any row whose slug is no
  longer in the range. Re-run it after changing `lib/products.ts`:
  `npx dotenv -e .env.local -- npm run seed:content`

### Pricing — per product

- `products.price_tzs` (migration 0004). Null falls back to
  `site_settings.cement_price_tzs`.
- Admin → Products has a price field per product (`ProductPriceField`).
- Read it with `getProductPricesTzs()` in `lib/cart/pricing-server.ts`, never a
  single global price. The cart sums per line.

### Customer accounts + repeat ordering

The client's biggest complaint: regular buyers retyping details every order.

1. **Device memory** — `lib/forms/remembered-details.ts`, a `useSyncExternalStore`
   store (same pattern as the cart). Prefills the order form, with a
   "Not you? Clear them" escape.
2. **Magic-link accounts** — `/account`. Supabase OTP, no passwords. Saved
   details, order history, and one-tap **Reorder** (`replaceAll` on the cart
   store). Orders placed while signed in attach via `orders.customer_id` and
   sync the customer's saved defaults.

⚠️ **SECURITY — do not regress this.** The original `handle_new_user` trigger gave
*every* new auth user a row in `public.profiles`, and `is_staff()` returns true
for anyone with an active profiles row. Adding customer sign-in on top of that
would have handed customers staff-level RLS access to orders, quotes,
applications and audit logs. Migration 0004 routes `account_type='customer'`
signups to `customer_profiles` instead. The admin dashboard layout now requires
an active staff profile, and `proxy.ts` skips its login redirect when `?denied=1`
is present (otherwise admin and login ping-pong forever). **Never reintroduce a
blanket profiles insert on signup.**

### AI assistant

- `app/api/chat/route.ts` → **OpenAI** (`OPENAI_API_KEY`, `OPENAI_MODEL`,
  default `gpt-4o-mini`). Moonshot/Kimi is gone.
- System prompt (`lib/ai/system-prompt.ts`) enforces **ASD-STE100 Simplified
  Technical English** for English replies, plus Kiswahili and Simplified Chinese.
- The client complained about `**` in answers: the prompt forbids markdown *and*
  the stream strips every `*` server-side (stateless, so it survives a `**` split
  across SSE chunks).

### Calculator

- Cement grade picker (auto-recommend, or pick any of the seven).
- Metres/Feet toggle. Switching units **converts** the entered values rather than
  reinterpreting them — verified 10 m × 10 m × 150 mm and 32.81 ft × 32.81 ft ×
  5.91 in both give 100 bags. Conversion helpers live in `lib/calculators.ts`.

### Content, brand and contact

- Campaign line is **"Building Stronger. Together."** (`site.positioning`).
  Tagline "We Build Stronger" is retained. "The Engineer's Choice" is retired.
- Home, About, Projects, Resources (six-tile hub), News (featured story +
  client's categories), Careers (Life at Camel Cement, Graduate & Internship,
  employee stories, Equal Opportunity) all rewritten to the client's copy.
- Full Quality Policy on `/quality` — **controlled text, do not reword without
  client sign-off**.
- Contact page: Google map embed (keyless, resolves to the real listing),
  directions link, and the email-overflow bug fixed (`inline-flex` → `inline-block`
  with `break-words`).
- Instagram / Facebook / TikTok brand glyphs in `components/site/social-icons.tsx`.
- WhatsApp floating button (`components/site/whatsapp-button.tsx`) above the chat
  camel. The PNG is a green tile with transparent corners, so it is rendered with
  **no container background**.
- Careers is in the main nav. Nine nav items only fit because the header tightens
  type/padding at `lg` and holds the quote button back until `xl` — if you add a
  tenth item, re-check `components/site/header.tsx` for overflow.
- Dealers: the 26 invented demo dealers were **deleted**; the client's 10 real
  dealers are seeded with names/areas only (`scripts/seed-dealers.ts`).

---

## Database

Supabase project is **live**. Migrations in `supabase/migrations/`, 0001–0004
applied. **0005 (`0005_web_analytics.sql`) is written but NOT applied yet**; see
*Last session*. If the push below fails with "Invalid access token", run
`npx supabase login` first. To push new ones:

```bash
export $(grep -E "^SUPABASE_(ACCESS_TOKEN|PROJECT_REF)=" .env.local | xargs)
npx supabase link --project-ref "$SUPABASE_PROJECT_REF"
npx supabase db push --linked
```

`0004_pricing_and_customer_accounts.sql` added: `products.price_tzs`,
`customer_profiles`, `orders.customer_id`, customer RLS, and the
`handle_new_user` fix.

---

## Blocked on the client — chase these

These are in `docs/camel-cement-website-feedback.pdf`, the document to send them.

1. **Dealer details** — phone numbers, addresses, opening hours, stocked grades
   for all 10, plus the trading area for Pastory Shayo. Deliberately left null
   rather than invented; the locator is thin until these land.
2. **Per-product positioning** — three products are 42.5N and two are 42.5R.
   Descriptions were written from the EN 197-1 cement-type definitions on the
   bags. The client needs to confirm wording and how the overlapping grades are
   differentiated commercially.
3. **Standards** — bags carry TZS 727-1 / EAS 18-1 (TBS). The review doc asked for
   EN 197-1, which is what the site shows. Confirm whether TBS should appear too.
4. **Project case studies** — names, locations, descriptions, photography.
5. **Careers testimonials** — real employee names and job titles.
6. **ISO 9001** — confirm current before launch; it appears on several pages.
7. **Prices** for each of the seven products.

---

## Decisions already made (do not relitigate)

- Prices and the cart **stay**; admin can edit each product's price.
- All existing pages **stay** (Sustainability, Gallery, FAQ, Contact, Product
  Finder, Cart, Order).
- ISO 9001 claims **stay for now**, pending the check above.
- **Phone number is +255 788 826 188** — the number printed on the new bags.
  The old +255 788 026 188 was wrong and has been replaced everywhere. It lives
  in `site.phone` / `site.phoneHref` / `site.whatsappNumber`; do not hardcode it.
- The client's copy deliberately strips specifics (Mbagala plant, thirteen years,
  24/7 production, grade count). This was done as asked. The trade-off — those
  specifics were the strongest persuasion and SEO material — is flagged in the
  feedback PDF so it is their informed choice.

---

## Conventions worth knowing

- **Do not reintroduce the icon-chip card.** "White box + hairline + soft shadow
  + pale rounded-square icon chip + bold title + grey paragraph, in a 3-or-4-up
  grid" was used in 19 feature grids. The client's words were that it "smells
  like AI generated" — and it is also the exact card the Amsons site uses, so it
  caused both complaints at once. Feature grids now use
  `components/site/feature-rows.tsx`: green rule, set number, heading, copy, no
  box. Cards are reserved for things that are genuinely objects — products,
  articles, dealers, certifications.
- One corner-radius ladder, declared in `globals.css`. Surfaces `rounded-lg`
  (16px), media and feature panels `rounded-2xl` (24px), pills `rounded-full`.
  There were eight competing radii before; don't start a ninth with an arbitrary
  `rounded-[Npx]`.
- Cards rest flat (`--shadow-card` is a 1px hairline) and only lift on hover.
- Never invent client data. Missing phone numbers, coordinates, certifications
  and project claims stay null with a note, rather than being filled with
  plausible-looking placeholders. The previous 26 fake dealers are the cautionary
  tale.
- Prefer `product.slug` over `product.grade` as an identifier.
- localStorage state uses `useSyncExternalStore` with a null server snapshot to
  avoid hydration mismatches. Do not read localStorage in an effect and `setState`
  — the lint rule rejects it. Resolve the value in a wrapper and remount the inner
  component via `key`.
- `npm run typecheck`, `npm run lint` and `npm run build` should all be clean
  before you call anything done.

## Useful commands

```bash
npm run dev
npm run typecheck
npm run lint
npm run build
npx dotenv -e .env.local -- npm run seed:content    # products, articles, FAQs
npx dotenv -e .env.local -- npx tsx scripts/seed-dealers.ts
npx tsx scripts/build-feedback-pdf.tsx              # regenerate the client PDF
npx tsx scripts/build-design-report-pdf.tsx         # regenerate the design-update report
```
