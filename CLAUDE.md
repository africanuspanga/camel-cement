@AGENTS.md

# Camel Cement — Project Handover

Last updated: 12 August 2026.

This file is the single source of truth for where the project stands. Read it
before starting work. Update it when you finish a meaningful chunk.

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

## Brand palette — green is retired (August 2026)

> **Superseded 18 August 2026 — read the next section.** Green is back, at the
> client's instruction and in their own brand green. The heading is kept so the
> reversal is visible rather than silent. What follows below still explains
> *why* green as chrome was wrong, and that reasoning still holds.

The site used to be green as **chrome**. That was the problem, and it must not
come back as chrome.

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

## Green, reinstated — 18 August 2026

The marketing team reviewed the all-black-and-yellow site and asked for green
back, "maybe 15%, but it cannot look like the Amsons website." They then issued
their official colour sheet: **`#06773d` green · `#fcaf17` yellow · `#231f20`
black · `#949599` grey**. So `camel-green-*` exists again, keyed on their green.

Their green and the Amsons green sit close in hue. **The separation is therefore
made by role, not by shade** — this is the rule to hold the line on:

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

## Current state: what shipped in the August 2026 round

Driven by the client's `WEBSITE REVIEW NOTES.docx` plus a follow-up meeting.
Everything below is done, builds clean, and was verified in a browser.

### Product range — rebuilt twice, now SEVEN products

The range moved from 4 grades → 5 (adding OPC) → **7 branded products** when the
client supplied new bag artwork (`public/new bags/`).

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

Supabase project is **live**. Migrations in `supabase/migrations/`, 0001–0004 all
applied. To push new ones:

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
