# Pre-launch checklist: camelcement.com

**Date:** 29 November 2026 · **Branch:** `prelaunch-checklist` · **Checked against:** the "Pre-Launch Checklists" pack (01–10)

Legend: ✅ already fine · 🔧 fixed on this branch · ⚠️ needs the client or you · ➖ not applicable

**Which lists applied.** 01, 02, 03, 04 and 05 in full. 06 and 08 partly. 07 got a light pass only, because the design is signed off. 09 is aimed at SaaS subscriptions: only its CTA, thank-you and UTM items apply, and they are covered under 01 and 06. 10 is iOS-only and does not apply.

**How it was verified.** Typecheck, lint and production build are all clean. Checks were run against a local production build (`next start`) in headless Chrome:

- 18 pages at 320, 360, 375 and 414 px, and 6 of them at 768 and 1280 px: 84 page-and-width combinations.
- A crawl of all 37 sitemap pages and their 72 internal and 16 external links.
- A parse of every page's metadata and JSON-LD.

---

## 01 · Launch essentials

| | Item | Notes |
|---|---|---|
| ✅ | Custom 404 | Branded, links home, and returns a real 404 status. |
| ✅ | Privacy policy and terms | `/privacy`, `/terms`, with a "last updated" date. |
| ✅ | Confirmation after submit | Each form shows a success screen with a reference number. |
| ✅ | Real contact details | +255 788 826 188, sales.cement@amsonsgroup.net, Plot 62-64 Mbagala. |
| ⚠️ | Cookie consent | GA loads for everyone. The footer's "Cookie Preferences" link only goes to the privacy page, so no preference control exists. Decide whether to rename the link to "Cookie Policy" or add a consent banner. That is a legal call for the client. |
| ✅ | Analytics recording | GA4 `G-TJG6KE2W0Z` is live. |
| 🔧 | Conversion events | New events: `generate_lead` on the contact, quote, order, job and talent forms; `add_to_cart`; and `click_to_call`, `click_whatsapp`, `click_email` on any link sitewide. ⚠️ Mark them as Key events in GA4 Admin. |
| 🔧 | Favicon set | Square 512 icon, `favicon.ico` (16/32/48), 180 px Apple icon, and a web manifest with 192/512 icons. The old icon was 128×122 and not square. |
| ✅ | Title and description on every page | See 03. |
| 🔧 | Share (OG) image | A 1200×630 site image, one per product and one per article, all under 250 KB so WhatsApp previews work. Before this, only articles had one. |
| ✅ | CTA above the fold, sticky mobile action | Hero CTAs; the WhatsApp button is always reachable. |
| ✅ | Forms: validation, loading, success, error, spam | Inline errors, a disabled button while sending, input kept on failure, and a honeypot plus rate limit. |
| ⚠️ | Submissions actually arrive | Not tested: a test submission would create a real lead or order in the live system. Send one test enquiry yourself and confirm it lands in the admin. |
| ✅ | HTTPS forced | http and non-www both 308 to `https://www.camelcement.com`. |
| 🔧 | Mobile friendly | Fixed the product-tab overlap on phones. No horizontal overflow at any tested width. |
| ✅ | Alt text | Content images have alt text; decorative ones have an empty `alt`. |
| ✅ | Contrast | Handled in the design round (see CLAUDE.md, brand palette). |
| ⚠️ | PageSpeed run | Not available here: Google's daily API quota was used up, and running Lighthouse from npm was blocked. Run https://pagespeed.web.dev on the live site after deploying. |
| ✅ | No secrets in the frontend | Only the Supabase URL, the anon key and the GA ID are public. |

## 02 · Polish & fixes

| | Item | Notes |
|---|---|---|
| ✅ | No horizontal scroll | Checked at 320, 360, 375, 414, 768 and 1280 px across 84 combinations. |
| 🔧 | Mobile overflow | Product tabs spilled over the panel at 360 px and below on all 7 product pages. |
| ✅ | Mobile menu | Radix Sheet: focus trap, Esc closes it, and tapping a link closes it. |
| 🔧 | Touch targets | Footer links went from 21 to 31 px tall and product-card links from 21 to about 41 px, with no layout change. A few small links remain: the copyright-bar links (20 px) and the breadcrumbs (21 px). Native checkboxes are 21 px. |
| ✅ | No broken internal links | 72 out of 72 return 200. |
| ✅ / ⚠️ | External links | Amsons, WhatsApp, Instagram, TikTok, Maps and directions all work. Facebook blocks automated checks, so open it once in a browser. |
| ✅ | Logo links home; phone and email clickable | `tel:` and `mailto:` throughout. |
| ✅ / ⚠️ | No placeholders | No lorem or TODO text. "Payments coming soon" in the cart is intentional. "Photography coming soon" appears where project or article photos are still missing (on the client chase list). |
| ✅ | Unique titles and descriptions | 24 indexable pages, all unique. |
| ✅ | Copyright year is dynamic | |
| 🔧 | No console errors | Every page is clean except `/gallery` (see the next row). |
| ⚠️ | Broken images in the gallery | 4 gallery items in the database ("Camel Cement 32.5N / 32.5R / 42.5N / 42.5R") point at deleted old-range bag photos. Replace or unpublish them in Admin → Gallery. |
| ⚠️ | Safari, Firefox and iOS | Only Chrome was available here. Open the site once on an iPhone. |

## 03 · SEO

| | Item | Notes |
|---|---|---|
| ✅ | No accidental noindex | |
| 🔧 | robots.txt | The sitemap pointer was `http://camelcement.com/...`, which redirects twice. It now uses the canonical host. |
| 🔧 | sitemap.xml | Uses the canonical host. Added `/gallery` and the live vacancies (it refreshes when jobs are published). Removed fake "last modified" dates: every build stamped every page as changed. |
| ⚠️ | Search Console and Bing Webmaster Tools | Verify both and submit the sitemap. Bing matters for ChatGPT search and Copilot. |
| 🔧 | Canonical tags | None existed. Every page now has one, via `pageMetadata()` in `lib/metadata.ts`. |
| ✅ | One host | `https://www.camelcement.com`. It is now fixed in code (`site.url`), so a wrong env var can't break it again. |
| 🔧 | Titles | "\| Camel Cement \| Camel Cement" appeared on most pages, including the home page. Now fixed. ⚠️ Two titles are still long because of the client's wording: `/products` (94 characters, lists all 7 names) and `/calculator` (76). Suggest shortening them. |
| ✅ | One H1 per page | |
| 🔧 | Heading order | 4 pages skipped from H1 to H3. The product cards on `/products` and the footer column titles are now H2, with no visual change. |
| 🔧 | Open Graph and Twitter | `og:url`, `og:image` and `summary_large_image` on every page. |
| 🔧 | Schema | One Organization + WebSite graph (legal name, parent Amsons Group, all socials, full address). Added Product properties, BreadcrumbList on products and articles, FAQPage, Article, and better JobPosting fields. `<` is now escaped in all JSON-LD, which blocks script injection. |
| 🔧 | Core Web Vitals inputs | Static pages instead of per-request rendering, and the hero video went from 20 MB to about 1 MB. See 05. |
| ⚠️ | Google Business Profile | It exists (it's the directions link). Make sure its name, address and phone exactly match the site. |

## 04 · Security

| | Item | Notes |
|---|---|---|
| 🔧 | Dependencies | Next.js went from 16.2.10 to 16.4.6, which closes 25 advisories including critical ones. `npm audit` went from 26 vulnerabilities to 1. The one left is `xlsx` (admin dealer import, staff-only), which has no fix on npm. ⚠️ Swap it for the SheetJS CDN build or a CSV parser. |
| ✅ | Keys hidden, `.env` ignored, no keys in git history | Checked the full history. |
| ⚠️ | Production env vars | `NEXT_PUBLIC_SITE_URL` in Vercel is `http://camelcement.com`. The code no longer reads it, so it is harmless, but delete it to avoid confusion. |
| ✅ | Auth on admin routes | Proxy check, plus a server check for an active staff profile in the dashboard layout, plus `requireStaff()` in every admin action. |
| ✅ | Row-level security | RLS is on for all 30 tables. Public reads go through `public_read_*` policies. |
| ✅ | Input validation | zod on every API route. |
| 🔧 | XSS | JSON-LD is now escaped; vacancy descriptions are written by admins. |
| 🔧 | Request size | The chat conversation is now capped at 12,000 characters (it was 160,000). |
| 🔧 | Upload limits | Job applications were allowed 5 MB per file, but Vercel rejects any request over 4.5 MB, so larger applications failed silently. Now capped at 4 MB for both files together, in the form and on the server. ⚠️ Admin gallery and resource uploads over 4.5 MB will still fail. The fix is uploading straight from the browser to Supabase Storage, which needs a supervised test on the live admin. |
| 🔧 | Security headers | Added `nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, and a CSP covering `frame-ancestors`, `base-uri`, `object-src` and `form-action`. HSTS is sent by Vercel. A full script-src CSP would need per-request nonces, which would undo the static rendering, so it was left out on purpose. |
| ✅ | CORS, cookies, CSRF | Same-origin API, Supabase SSR cookies, and Server Actions check the request origin. |
| ⚠️ | Rate limiting | The limits are kept in each server's memory, so they apply per instance only. Add Vercel Firewall rate-limit rules on `/api/*`. |
| ⚠️ | Spend caps | Set a monthly budget on the OpenAI project, and check the Vercel spend limits. |
| ✅ | Prompt injection | The chat has no tools or actions; it only produces text. |
| ✅ | Prices set on the server | The order API reads prices from the database. |
| ✅ / ⚠️ | Monitoring | An admin audit log exists. There's no error alerting (for example Sentry or Vercel log drains). |

## 05 · Performance

| | Item | Notes |
|---|---|---|
| 🔧 | Server-side caching | The home page, products, all 7 product pages, the finder, quality, projects, dealers, careers and the vacancies used to render on every request, in Virginia. They are now prerendered on the CDN and refresh within 5 minutes, or straight away when an admin edits something. The cause was a database client that read login cookies for public data (now `lib/supabase/public.ts`). Before the change, these pages took 1.2–1.6 s to start loading from Dar es Salaam, against about 0.5 s for static pages. |
| 🔧 | Media | The hero video went from 20 MB to 1.0 MB (WebM) / 1.4 MB (MP4), with a 61 KB poster. It is skipped in data-saver mode, on 2G and for reduced motion, and cached for a year. A phone's first visit to the home page went from **21.3 MB to 3.3 MB**. `logo.png` went from 2.2 MB to 47 KB. 11 MB of duplicate bag artwork was moved out of `public/`. |
| ✅ | Image formats and lazy loading | `next/image` everywhere on the public site. |
| ✅ | Fonts | `next/font`, self-hosted, with `swap`. |
| ✅ | Analytics deferred | `@next/third-parties` GA. |
| ⚠️ | JS weight | 336 KB of compressed code on the home page. The `motion` library is used only for the logo marquee, and the chat widget loads eagerly. Both are worth a follow-up. |
| ⚠️ | Function region | Functions run in `iad1` (US East). Check the Supabase region and move the Vercel function region next to it. |
| ⚠️ | Lighthouse | See 01. |

## 06 · UX features

✅ Mobile menu, sticky header, skip link, focus styles, floating WhatsApp button, success and error states. 🔧 The FAQ now uses native `<details>`: answers are crawlable and the look is unchanged. ⚠️ **UTM capture on leads** is worth adding, so the marketing team can see which campaign produced each order. It needs a database column. ➖ Dark mode, search, print stylesheet.

## 07 · UX laws (light pass)

The design is signed off, so nothing was changed for this list. Fitts's law (tap targets) is covered above. One note: on phones, the WhatsApp and chat buttons stack at the bottom right and cover part of the hero text and the order page's "+" buttons as you scroll. Consider combining them into one button on small screens.

## 08 · AI & online visibility (needs the client)

On the site, all of this is done: crawlers including GPTBot, ClaudeBot and PerplexityBot are allowed, the content is crawlable, the schema is in place, and `/llms.txt` is live. Off the site, the client should claim or confirm each of these, with **identical name, address and phone** everywhere:

- Google Business Profile, plus asking happy customers for Google reviews.
- Bing Places.
- Apple Business Connect.
- LinkedIn company page.
- YouTube: upload the brand film with captions.
- Wikidata entry, if Camel Cement or Amsons qualifies.
- Glassdoor and Indeed employer pages, since they are hiring.
- Tanzanian trade directories and press. The "African Company of the Year 2026" story is a good backlink source.
