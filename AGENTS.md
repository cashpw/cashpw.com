# `cashpw.com` Agent Guidelines

Static Hugo site deployed to `https://cashpw.com` from `main` via GitHub Pages.

## Generated vs. hand-maintained files

-   **Generated (do not hand-edit)**: `content/posts/*.md` and `static/ox-hugo/*` are produced and pruned by `~/proj/dotfiles/config/doom/lisp/cashpw-blog.el`. Manual edits here are overwritten on the next export.
-   **Hand-maintained**: `content/_index.md`, `config.yml`, `layouts/partials/toc.html`, `.github/workflows/gh-pages.yml`, `CNAME`, and the 7 root icon/manifest files in `static/` (`favicon.ico`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png`, `site.webmanifest`).
-   **Privacy fence**: Public GitHub repository. Keep repo-local identity set to `Cash Prokop-Weaver <cashbweaver@gmail.com>` and never commit private note UUIDs, work references, or non-personal email addresses.

## Theme submodule (`themes/hugo-tufte`)

-   `themes/hugo-tufte` is a plain-CSS Hugo theme (`assets/css/` bundled with `resources.Concat | resources.Minify`; no Sass or Hugo extended requirement; `min = "0.158.0"`, explicit `math: true` opt-in).
-   Initialize after cloning: `git submodule update --init --recursive`.
-   **Trap**: When editing `themes/hugo-tufte`, push the submodule commit (`git -C ~/proj/cashpw.com/themes/hugo-tufte push origin main`) **before** pushing `~/proj/cashpw.com` `main`, or GitHub Actions' submodule checkout fails.

## Build, preview, and deploy

CI pins Hugo `0.167.0` in `.github/workflows/gh-pages.yml` and runs `hugo --gc --minify --panicOnWarning`. Verify locally before pushing:

```bash
# Strict build verification (zero warnings)
hugo -s ~/proj/cashpw.com --gc --minify --panicOnWarning --destination /tmp/cashpw-verify && rm -rf /tmp/cashpw-verify

# Local preview server
hugo -s ~/proj/cashpw.com server -D
```

Pushing to `main` triggers GitHub Actions (`peaceiris/actions-gh-pages@v4`) to publish `https://cashpw.com`. Verify SSH agent auth (`ssh-add -l`) before pushing.

## Canonical publishing runbook

When authoring `:public:` notes, exporting posts (`SPC m m b` or `~/proj/dotfiles/scripts/blog-export`), un-publishing posts, or troubleshooting export errors, read `~/proj/dotfiles/config/doom/docs/publishing.md`.
