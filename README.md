# BombWax owner-reference concept

A standalone website concept for the owner of bombwax3d.com. It brings the real ring sample, custom-design offer and primary action into the first screen, and demonstrates a two-step design brief flow. This is not a live store.

## Run

Serve `public/` with any static HTTP server, for example `python -m http.server 4173 --directory public`.

## Release

Static files in `public/` are published to the `gh-pages` branch. GitHub Pages serves that branch's root. Review desktop/mobile captures, interactive states, accessibility and source boundaries before release. Verify the deployed page and file hashes after the Pages build succeeds. Do not publish repository-root product/design/research documentation into the website.

## Mockup boundaries

- Hero ring and tattoo swallows are real source-site assets. Logo paths are preserved from the source site's SVG.
- The concept gallery is AI-generated illustrative work, explicitly labeled on the page.
- The design brief preview is entirely local, uses no storage or backend, and collects no contact or payment details.
- Pricing, turnaround time, checkout, order delivery and revision policy remain owner decisions. The original shop was empty when inspected. No conversion lift is claimed or measured.
- `noindex,nofollow` keeps this reference concept out of search results; it does not make the preview private.

See `research/assets.md`, `PRODUCT.md`, `DESIGN.md`, and `.impeccable/surfaces/public-index-html.md` for source and design context.

## Publish commands

After checks and a source commit:

```powershell
node tools/check.mjs
node --check public/script.js
git push -u origin codex/bombwax-studio
$siteCommit = git subtree split --prefix public
git push origin "${siteCommit}:refs/heads/gh-pages"
```

Configure GitHub Pages to publish `gh-pages` at `/`. Inspect Pages build status and verify the live page, its primary action, gallery assets, sample view, and local brief flow. Search indexing is discouraged by metadata; the URL remains public and shareable.
