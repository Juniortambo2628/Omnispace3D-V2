## What changed
<!-- In plain language: what will visitors see differently? Which pages? -->

## Why
<!-- The request this answers. -->

## Sources
<!-- For every new or changed figure, quote or claim: where it comes from (document and page, or "confirmed by Susan"). Write "None" if no facts changed. -->

## Screenshots
<!-- Before and after, on desktop and at phone width (390px). -->

## How to check it
<!-- Steps someone can follow on the live site after merge. -->

## Risk
<!-- Tick one. See "High-risk areas" in CLAUDE.md. -->
- [ ] Low: wording, layout or styling of the public pages only
- [ ] Needs Kevin: touches the content rules in code, the admin, the contact form, the database, SEO or redirects, config, packages or deployment

## Checks
- [ ] Started from the latest default branch; no other open pull request changes the same pages
- [ ] `php artisan test` and `npm run build` pass
- [ ] Works at phone width without sideways scrolling
- [ ] No invented figures: anything unconfirmed is marked `[to confirm: ...]`
