# OmniSpace 3D website (omnispace3d.com)

The public website of OmniSpace 3D Events Ltd, an end-to-end event production
company in Nairobi (founded 2018): case studies, the four services, Safety &
Standards, About and a triaged contact form. Content is edited by staff in the
Filament admin at `/admin`; the page layouts and some fixed wording live in code.

Two sides work on it: **Kevin** (developer, owns the repository) and the
**OmniSpace team** (Susan and colleagues, non-technical), who work through
Claude Code signed in to GitHub as the `Omnispace3D` account. Both use Claude
Code here, so this file is the shared rulebook. When a request and this file
disagree, follow this file and say so.

## Merging is deploying

Every merge to the default branch (`scaffold/no-cost-stack`) runs the tests and
deploys to omnispace3d.com automatically (`.github/workflows/ci-deploy.yml`).
There is no staging. So:

- Never push to the default branch. Work on a branch and open a pull request.
- Use the branch your Claude Code session assigns (usually `claude/...`); if it
  assigns none, name it after the change (`omnispace/<short-topic>`).
- One request per pull request. Small pull requests are reviewed faster and are
  easy to undo.
- Never merge a pull request from the OmniSpace side. Kevin reviews and merges
  (see `.claude/skills/steward/SKILL.md`).

## Before you start

1. `git fetch origin && git checkout -b <branch> origin/scaffold/no-cost-stack`:
   always start from the latest default branch.
2. Check open pull requests that touch the same pages. If one does, stop and
   say so, so the two changes can be coordinated.
3. Restate the request in plain language: what will change, what stays the
   same, which pages are affected. Ask when something is unclear.
4. If the change is to content an editor can change in `/admin` (case studies,
   gallery items, stats, client logos, testimonials, team members, site
   settings), say so: it is quicker to change there and needs no pull request.

## Working with the team: changes, feedback and files

The team is not technical. Keep every reply in plain words: say what will change
and that it has been "sent to Kevin for approval". Don't talk about branches,
commits or pull requests unless they ask. Every request ends in one of three
places:

1. **A change you can make** (wording, layout, styling): make it and open a pull
   request as described below. Kevin approves it and it goes live.
2. **Feedback, a problem or an idea** they don't want built yet, or anything in a
   high-risk area: open a GitHub issue in this repository instead of changing
   code. Title it `[Team] <short plain summary>`. In the body, put their own
   words, the page or link, what they expected and what they saw, and any
   figures with their source. Then tell them it has been passed to Kevin. When
   unsure whether they want a change or a note, ask.
3. **Files they share** (photos, logos, documents):
   - The repository is public. **Never commit documents** such as company
     profiles, letters, price lists, contracts or anything marked confidential.
     Read them in the conversation, use the facts (with the document and page
     as the source), and leave the file out.
   - Photos and logos meant for the site go on a branch under
     `content-inbox/<YYYY-MM-DD>-<short-topic>/`, with a `NOTES.md` listing each
     file, where it should appear, and the photographer credit and whether the client has given permission (both are required before a photo can be published). Open a pull request titled
     `[Content] <topic>`. Kevin loads them through `/admin`; they never go live
     straight from the inbox.
   - If the change is something staff can do themselves in `/admin`
     (case studies, gallery photos, stats, client logos, testimonials, team members, site settings), say so as well: it is quicker and needs no approval.

## Content rules (what the site may say)

These come from the client's Website Strategy & Blueprint. Several are also
enforced in code; never weaken that code.

- **No invented facts.** Use only figures, quotes, client names and claims from
  documents the OmniSpace team has provided, or that they confirm in the
  conversation. If a figure is missing, write `[to confirm: what is needed]`
  and ask. Leave a point out rather than guess.
- **Every figure needs a source.** Say in the pull request where each new or
  changed number comes from (document and page, or "confirmed by Susan").
  Stat tiles only show when marked verified (`Stat::visible()`).
- **No padding.** If there are two real points, write two. Never add a point
  only to reach three or four.
- **Scale, never money.** Case studies show delegates, countries, square
  metres, build days, crew, screens. Never contract values, prices or
  currencies (enforced by `App\Rules\ScaleOnly`).
- **Permissions.** UN agency emblems never go on the logo wall; other logos only
  with permission on file; a case study is published only with client consent;
  every photo carries a photographer credit. Don't bypass these checks.
- **Square brackets** (`[...]`) in the current copy mark placeholders waiting
  for confirmed information.
- **Voice:** plain and confident, short headlines, one-line bullets, British
  spelling. Prefer broad capability ("sound for audiences up to 50,000") to
  equipment model names.

## Before you open a pull request

Run these and fix what fails (CI runs the tests and blocks the merge):

```bash
composer install && npm ci          # first time only
cp -n .env.example .env && php artisan key:generate   # first time only
php artisan test                    # all tests must pass
npm run build                       # must build
```

- Look at the change in a browser on desktop and at phone width (390px), and
  put screenshots in the pull request.
- Fill in the pull request template, including the risk level and the source
  of any new figures.

## High-risk areas: mark the pull request "Needs Kevin"

Changes here are allowed, but say so before building, and Kevin approves them
before merge (`.github/CODEOWNERS` makes this automatic):

- The content rules in code: `app/Rules`, `app/Models` (`Stat`, `ClientLogo`,
  `CaseStudy` publishing), `tests/Feature/BriefRulesTest.php`.
- The admin and its permissions: `app/Filament`, users and roles.
- The contact form and email: `EnquiryController`, mail settings.
- The database: anything in `database/`. Never edit an old migration; add a new
  one.
- SEO and redirects: `routes/`, `resources/views/app.blade.php`,
  `app/Support/Seo.php`, the sitemap.
- Configuration and deployment: `config/`, `bootstrap/`, `deploy/`, `.github/`,
  `.env.example`, `composer.json` / `package.json` (new packages),
  `public/index.php`, and this file.
- Never put secrets in code, pull requests or messages: no passwords, keys or
  values from `.env`.

Wording, layout and styling of the public pages (`resources/js`,
`resources/css`) are low risk.

## How the site is built (reuse, don't reinvent)

Laravel 12 + Inertia 2 + React 19, Tailwind CSS 4, Filament 4 for `/admin`.

- Pages: `resources/js/Pages` (Home, Work, Services, Safety, About, Contact).
  The shared header, footer, preview banner and closing banner are in
  `resources/js/Layouts/Site.jsx`.
- Shared pieces: `resources/js/Components/Ui.jsx` (`PageHeader`, `Badge`, `H2`,
  `Section`, `CaseCard`, `DraftTag`, `PhotoPending`), `Motion.jsx` (`Reveal`, `CountUp`),
  `HeroMedia.jsx`, `VideoEmbed.jsx` (YouTube or Vimeo only, never self-hosted).
- Colours come from the theme in `resources/css/app.css` (`teal`, `teal-ink`,
  `teal-dark`, `teal-light`, `night`, `ink`, `muted`). Write `text-teal-ink`,
  never `text-[#087F7F]`. No black: `night` is the brand dark grey.
- Two colour looks are available for review (`?look=grey|teal`, default from
  `SITE_LOOK`); both come from theme tokens, so new pages get them for free.
- Every page must work at 390px wide without sideways scrolling.
