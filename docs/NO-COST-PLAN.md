# OmniSpace 3D: the no-cost build plan

This plan replaces the blueprint's Webflow recommendation (Section 7, Scenario A, about USD 300/yr plus a USD 1,500–5,000 build) with a build on the stack already used across the Juniortambo2628 repos. It delivers the same result: the 10 core pages, the case-study library, the Gallery, editing that can't break the design, and the launch-day technical set.

**Stack:** Laravel 12 · Inertia 2 + React 19 · Tailwind 4 · Filament 4 (admin) · MySQL · GitHub Actions → cPanel.
This is the same pattern as Najenga, Tena-host and TFE, and the same deploy route as `shop-omnispace3d` and `omnispace3d-web`.

---

## 1. Why this route matches what Webflow was chosen for

Section 7.2 of the blueprint gives four reasons for Webflow. Here is how each one is met without it:

| Webflow reason (blueprint §7.2) | How the no-cost stack delivers it |
|---|---|
| **Brand exactness.** Pixel control over the teal palette, Arial and the photo style. | The design is hand-built in Tailwind with one token file (`resources/css/app.css` `@theme`: teal `#0A9696`, Arial stack). There is no builder between the design and the code, so nothing drifts. |
| **Editing that can't break the design.** Staff add case studies, swap photos and update stats without touching layout. | The **Filament admin at `/admin`** offers forms only: text, images, tags, repeaters. Editors never see layout, CSS or blocks, which makes this stricter than Webflow's Editor. The two roles are *Editor* (content) and *Admin* (settings, users). |
| **Near-zero maintenance.** No plugins and no patching. | The site has one framework and three first-party packages, with no plugin marketplace. Dependabot (free) opens update PRs, CI runs lint and smoke tests on each one, and merging deploys. Expect about 30 minutes a month (see §5). |
| **Longevity.** A growing CMS collection with sector and service tags. | `case_studies` is a real table, tagged by `sectors` and `services`. The data is fully portable as MySQL, with no lock-in or CSV-only export. |

The **brief's own rules are enforced in code**, not left to editor discipline. Webflow can't do this:

- **Standing rule 1 (no contract values).** The case-study metrics panel accepts only scale units (delegates, countries, heads of state, sqm, build days, crew, screens, channels). It has no currency field, and a validator rejects `KES`, `USD`, `$` and `Ksh` in metric values.
- **Standing rule 2 (UN emblems stay off the logo wall).** A logo flagged `is_un_agency` can't be published to the wall.
- **Claim discipline (§2.3).** Every stat tile has a `source` and a `verified` flag, and only verified tiles render. The five red-box open items are seeded as **unverified**, so they stay off the site until someone ticks them.
- **Logo permissions (§8.3).** A logo publishes only when `permission_on_file` is ticked.
- **Imagery rule (§8.2).** Every gallery item and case photo requires a `photographer_credit`. Video is a YouTube or Vimeo URL only, never self-hosted (§5.5).

---

## 2. Cost comparison

| | Webflow (blueprint Scenario A) | This plan |
|---|---|---|
| Platform | ~USD 300/yr | **USD 0.** Runs on the cPanel hosting the domain already sits on (Bluehost, currently serving the placeholder). |
| Build | USD 1,500–5,000 (agency) | **USD 0 cash.** Your time; Claude drafts copy and case studies as the blueprint already planned. |
| CDN / SSL / DDoS | included | **USD 0.** Cloudflare Free in front of cPanel (DNS, cache, SSL) plus cPanel AutoSSL. |
| Forms + spam protection | included | **USD 0.** Laravel mail through the existing `info@omnispace3d.com` mailbox, plus Cloudflare Turnstile. |
| Analytics / search | GA4 + GSC (free either way) | Same |
| Image optimisation | included | **USD 0.** WebP renditions generated on upload (`intervention/image`, already in your toolbox from `shop-omnispace3d`). |
| **Unavoidable** | domain renewal | domain renewal, plus the existing hosting bill if it isn't already sunk |

> ⚠️ **Confirm before committing to this route:** the Bluehost plan behind omnispace3d.com must give you **PHP 8.2+, MySQL, SSH access, and Composer or the ability to upload `vendor/`**. If it's a basic shared plan with no SSH, the GitHub Actions deploy still works over FTP (`SamKirkland/FTP-Deploy-Action`), with `vendor/` built in CI. **Don't use Vercel Hobby:** its terms forbid commercial use, and Laravel doesn't fit it anyway.

---

## 3. Architecture

```
Browser ──► Cloudflare (free: DNS, CDN, SSL, cache /storage/* + /build/*)
               │
               ▼
          cPanel (Bluehost) ── public_html → laravel/public
               │
     ┌─────────┴──────────────────────────┐
     │ Laravel 12                          │
     │  • Public site: Inertia + React     │  ← <head> (title, meta, OG, JSON-LD)
     │    pages, server-rendered <head>    │    rendered server-side in Blade
     │  • /admin: Filament (Livewire)      │  ← the "Webflow Editor" equivalent
     │  • Mail: cPanel SMTP → info@        │
     │  • Redirects: 4 ghost URLs → 301    │
     │  • /sitemap.xml generated from DB   │
     └─────────┬──────────────────────────┘
               ▼
            MySQL (cPanel)
```

**The SEO decision.** Shared cPanel can't run a persistent Node process, so Inertia SSR is off. To keep search engines and link previews happy without it:

1. Each controller passes `meta` through `Inertia::render(...)->withViewData(...)`. `app.blade.php` prints the `<title>` (blueprint §6.7 pattern), the description, Open Graph tags, canonical URL and JSON-LD **in the initial HTML**. WhatsApp and LinkedIn previews and the Organization schema work with no JavaScript.
2. Google renders the React body, so case-study text is indexed. If the host later offers "Setup Node.js App", switch on Inertia SSR. No code changes are needed.

---

## 4. Content model (mirrors blueprint §6 and §8)

| Table | Purpose | Key fields |
|---|---|---|
| `case_studies` | The proof engine (§6.3). Its fields follow the §6.3 template. | title, slug, client, event, year, tier (1–3), is_lead, is_featured, hero_image, hero_video_url, context, brief, delivered, metrics (JSON: label + value, scale units only), safety_line, testimonial, testimonial_attribution, testimonial_cleared, permission_on_file, published_at |
| `sectors` | Work filter: Government & Multilateral, Diplomatic, Corporate, Exhibitions & Trade | name, slug |
| `services` | The four doors (§6.4), each with door copy and body | name, slug, door_copy, body, sort |
| `case_study_sector` / `case_study_service` | Tag pivots | |
| `case_study_images` | 5–12 per case | path, alt, photographer_credit, sort |
| `gallery_items` | The Gallery (§6.3), filterable by work type | category (structures-tents, av-staging, decor-furnishing, exhibitions-stands, site-services), image or video_url, caption, event, photographer_credit, case_study_id? |
| `stats` | "By the numbers" (§2.2) | value, label, source, verified, sort |
| `client_logos` | Logo wall (§8.3) | name, logo, permission_on_file, is_un_agency, sort |
| `testimonials` | Excerpts from reference letters (§8.4) | quote, name, title, organisation, cleared |
| `team_members` | About: five department heads (§8.5) | name, title, department, bio, portrait, consented |
| `enquiries` | Contact form, triaged (§6.6) | route (new-business, general, careers), name, organisation, email, phone, note |
| `settings` | Footer record and Organization schema | address, phones, email, memberships, socials, us_office_confirmed |

---

## 5. Maintenance (what "free" really costs)

Being honest about the trade-off the blueprint flags for "custom static build": every *design* change goes through a developer, but **content does not**. The team edits through Filament, and only the layout needs you.

| Task | Who | Effort |
|---|---|---|
| New case study each quarter, gallery batches after events, stat re-verification twice a year | OmniSpace marketing in `/admin` | the 2–4 days/month the blueprint already budgets |
| Merge Dependabot PRs (CI must be green) | you | ~30 min/month |
| Backups | cPanel nightly backups plus `spatie/laravel-backup` to Google Drive (free; optional) | set once |
| Design changes | you, or a Claude Code session | as needed |

Bus-factor mitigation: this repo carries `DEPLOYMENT.md`, CI and a seeded local dev setup, so any Laravel developer in Nairobi (the deepest talent pool) can take over.

---

## 6. Build sequence (aligned to blueprint §8.7)

| When | Action |
|---|---|
| **Days 1–3: interim (blueprint Scenario C)** | Deploy this repo with only Home (hero, stats, contact) live and the rest behind `LAUNCH_FULL_SITE=false`. **This kills the Bluehost "Coming Soon" advert and the ghost 404s immediately**, at no cost. Add the 301s, Organization schema and GSC verification the same day. |
| Week 1 | Get cPanel/SSH, DNS and Cloudflare access. Point the GitHub Actions deploy at cPanel. Seed the content model. Create Editor accounts. |
| Weeks 1–2 | Claude drafts the copy pack and case studies, and editors paste them into `/admin`. Build the design system (tokens, hero, stat tiles, case template). |
| Weeks 2–6 | Build the pages: Work (library + Gallery), the four service doors, Safety & Standards, About, Contact. Photography and clearances run in parallel (they're the critical path, not the build). |
| Weeks 6–8 | Content load, QA against the brief, set `LAUNCH_FULL_SITE=true`, then GA4 and the GSC sitemap submit. |
| Ongoing | One case per quarter, stats re-verified twice a year, Dependabot merges. |

---

## 7. Launch-day technical set (blueprint §6.7), already scaffolded

- [x] 301s: `/what-we-do/` → `/services`, `/contact-us/` → `/contact`, `/privacy-policy.html` → `/privacy`, plus the old home variants (`/index.php`, `/home`) → `/`
- [x] Title pattern: `[Page] — OmniSpace 3D | End-to-End Event Production, Kenya`
- [x] Organization JSON-LD with the Eldama Park address, read from settings
- [x] `/sitemap.xml` generated from published pages and cases
- [x] GA4 tag, loaded only when `GA4_ID` is set
- [ ] Google Search Console verification (DNS TXT via Cloudflare)
- [ ] Decide what happens to `omnishop.omnispace3d.com` (`shop-omnispace3d` exists, so redirect or revive it)
- [ ] Google Business Profile at Eldama Park (blueprint §3.2, parallel channel)

> Note: the Drive brochures (AV Services, Exhibition Stands) still list the **Abacus Lane / Baba Dogo** address beside Eldama Park, and the **Atlanta office**. The site uses Eldama Park only. The Atlanta office stays hidden (`us_office_confirmed = false`) until Susan confirms it (open item 5).
