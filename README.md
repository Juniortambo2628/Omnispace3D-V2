# omnispace3d.com: V2

This is the proof-led site from the **Website Strategy & Blueprint (July 2026)**, built on a no-cost stack in place of Webflow.
Read **[docs/NO-COST-PLAN.md](docs/NO-COST-PLAN.md)** first. It explains why this route delivers what the blueprint needs, what it costs, and the build sequence.

**Stack:** Laravel 12 · Inertia 2 + React 19 · Tailwind 4 · Filament 4 (`/admin`) · MySQL · GitHub Actions → cPanel.

## Local setup

```bash
composer install && npm install
cp .env.example .env && php artisan key:generate
php artisan migrate --seed          # seeds the blueprint skeleton (unpublished)
php artisan make:filament-user      # your editor login for /admin
composer run dev                    # or: php artisan serve + npm run dev
```

## Where things live

| Blueprint section | Code |
|---|---|
| §6.2 Homepage wireframe (9 blocks) | `resources/js/Pages/Home.jsx` |
| §6.3 Work, case-study template, Gallery | `Pages/Work/*`, `App\Models\CaseStudy`, `GalleryItem` |
| §6.4 Four service doors | `Pages/Services/*`, `App\Models\Service` |
| §6.5 Safety & Standards | `Pages/Safety.jsx` |
| §6.6 About, Contact (triaged), footer | `Pages/About.jsx`, `Pages/Contact.jsx`, `Layouts/Site.jsx` |
| §6.7 Titles, schema, 301s, sitemap | `App\Support\Seo`, `resources/views/app.blade.php`, `routes/web.php` |
| §2.2–2.3 Stats and claim discipline | `Stat::visible()`, `ClientLogo::onWall()`, `App\Rules\ScaleOnly` |
| Editing UI ("Webflow Editor") | `app/Filament/Resources/*` |
| Brand tokens | `resources/css/app.css` (`@theme`) |

The blueprint's rules are covered by tests: `php artisan test` (see `tests/Feature/BriefRulesTest.php`).

## Launch switches (`.env`)

| Key | Effect |
|---|---|
| `LAUNCH_FULL_SITE=false` | Interim mode (Scenario C): only Home, Contact and Privacy are public. This replaces the Bluehost placeholder on day one. |
| `GA4_ID` | Loads GA4 when set |
| `TURNSTILE_SITE_KEY` / `TURNSTILE_SECRET` | Cloudflare Turnstile on the contact form (free) |
| `MAIL_*`, `MAIL_TO` | cPanel SMTP; enquiries go to `info@omnispace3d.com` |

## Deploy

On a push to the default branch (`scaffold/no-cost-stack`, so merging a PR) or `main`, CI runs the tests, builds `vendor/` and `public/build`, rsyncs to cPanel, then migrates.
Repo secrets: `SSH_HOST`, `SSH_USER`, `SSH_KEY`, `SSH_PORT`, `DEPLOY_PATH`. Point the domain's document root at `DEPLOY_PATH/public`.
