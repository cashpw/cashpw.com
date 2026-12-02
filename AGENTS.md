# `cashpw.com` Agent Guidelines

Static Hugo site deployed to `https://cashpw.com` from `main` via GitHub Pages.

## Generated vs. hand-maintained files

-   **Generated (do not hand-edit)**: `content/posts/*.md` and `static/ox-hugo/*` are produced and pruned by `~/proj/dotfiles/config/doom/lisp/cashpw-blog.el`. Manual edits here are overwritten on the next export.
-   **Hand-maintained**: `content/_index.md`, `config.yml`, `package.json`, `layouts/partials/toc.html`, `scripts/visual-test.mjs`, `tests/visual/goldens/`, `.github/workflows/gh-pages.yml`, `CNAME`, and the 7 root icon/manifest files in `static/` (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, `site.webmanifest`).
-   **Image pipeline (`module.mounts`)**: `config.yml` excludes `/ox-hugo/**` from `static` (`! /ox-hugo/**` before `**`, required by Hugo v0.153+ top-down `files` matching) and mounts `static/ox-hugo` to `assets/ox-hugo` so `figure.html` emits WebP + resized fallbacks without copying raw source images into `public/ox-hugo/`.
-   **Privacy fence**: Public GitHub repository. Keep repo-local identity set to `Cash Prokop-Weaver <cashbweaver@gmail.com>` and never commit private note UUIDs, work references, or non-personal email addresses.

## Theme submodule (`themes/hugo-tufte`)

-   `themes/hugo-tufte` is a plain-CSS, zero-external-request Hugo theme (vendored `modern-normalize` + Tufte CSS + print CSS bundled via `resources.Concat | resources.Minify | resources.Fingerprint "sha256"` with SRI; no Sass; `min = "0.158.0"`; explicit `math: true` opt-in).
-   Initialize after cloning: `git submodule update --init --recursive`.
-   **Trap**: When editing `themes/hugo-tufte`, push the submodule commit (`git -C ~/proj/cashpw.com/themes/hugo-tufte push origin main`) **before** pushing `~/proj/cashpw.com` `main`, or GitHub Actions' submodule checkout fails.

## Development, verification, and deploy

CI pins Hugo `0.167.0` in `.github/workflows/gh-pages.yml` and runs `hugo --gc --minify --panicOnWarning`. Verify locally from `~/proj/cashpw.com` before pushing:

```bash
# Strict production build (zero warnings)
npm run build

# Local preview server
npm run serve

# Visual goldens (12 PNGs) + full-site DOM invariant audit (zero external requests, HTTP >= 400, console errors, broken imgs, or overflow)
npm run test:visual

# Re-baseline visual goldens after intentional visual changes
npm run test:visual:update
```

Pushing to `main` triggers GitHub Actions (`peaceiris/actions-gh-pages@v4`) to publish `https://cashpw.com`. Verify SSH agent auth (`ssh-add -l`) before pushing.

## Canonical publishing runbook

When authoring `:public:` notes, exporting posts (`SPC m m b` or `~/proj/dotfiles/scripts/blog-export`), un-publishing posts, or troubleshooting export errors, read `~/proj/dotfiles/config/doom/docs/publishing.md`.
