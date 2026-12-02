# cashpw.com

Personal website and digital garden published at `https://cashpw.com`, built with [Hugo](https://gohugo.io/) (`0.167.0`) and the plain-CSS [hugo-tufte](https://github.com/cashpw/hugo-tufte) theme.

Favicon links provided by [cashpw/favicon-links](https://github.com/cashpw/favicon-links).

## Development

Prerequisites: `hugo` (`0.167.0+extended`), `node` (`>= 24`), `google-chrome`, and ImageMagick (`magick`) for visual regression tests.

```bash
# Clone with the theme submodule (or initialize an existing clone)
git submodule update --init --recursive

# Preview locally (serves at http://localhost:1313/)
npm run serve

# Strict production build (matches CI: hugo --gc --minify --panicOnWarning)
npm run build

# Run 12 visual screenshot goldens + full-site DOM invariant audit
npm run test:visual

# Update visual goldens after intentional visual changes
npm run test:visual:update
```

## Repository Layout

| Path | Ownership | Purpose |
| :--- | :--- | :--- |
| `content/_index.md` | Hand-maintained | Home page prose and recommended post links (`relref`). |
| `config.yml`, `layouts/` | Hand-maintained | Site configuration, `module.mounts` image pipeline, and partial overrides (`layouts/partials/toc.html`). |
| `package.json`, `scripts/visual-test.mjs`, `tests/visual/goldens/` | Hand-maintained | Build/test scripts, zero-dep CDP screenshot + DOM invariant harness, and baseline PNG goldens. |
| `static/` (7 root icons/manifest) | Hand-maintained | Favicons, touch icons, and `site.webmanifest`. |
| `content/posts/*.md`, `static/ox-hugo/` | Generated | Exported from `:public:` Org notes by `cashpw-blog` (`~/proj/dotfiles/scripts/blog-export`). |
| `themes/hugo-tufte/` | Submodule | Plain-CSS Tufte Hugo theme (`github.com/cashpw/hugo-tufte`). |
| `.github/workflows/gh-pages.yml` | Hand-maintained | Builds with Hugo `0.167.0` and deploys `main` to GitHub Pages. |

## Documentation

-   [AGENTS.md](AGENTS.md): Repo boundaries, submodule push order, and verification commands.
-   `~/proj/dotfiles/config/doom/docs/publishing.md`: Full end-to-end authoring, export (`SPC m m b` and CLI), preview, and deploy runbook.
