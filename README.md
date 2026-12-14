# paperblade.css

![Run tests](https://github.com/dalepotter/paperblade.css/actions/workflows/test.yml/badge.svg)

A Notion-inspired theme for [Blades CSS](https://blades.dev/).

It's one stylesheet, loaded after Blades, that changes only Blades' design tokens and a handful of rules. There's no build step and no JavaScript.

**Demo:** <https://dalepotter.github.io/paperblade.css/>

## Usage

Add three stylesheets, in this order, each pinned to an exact version:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fontsource-variable/inter@5.3.0/index.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@sveti/blades@3.1.4/css/blades.min.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/dalepotter/paperblade.css@v1.0.0/paperblade.css">
```

- **Inter** comes from Fontsource (SIL Open Font License 1.1). paperblade.css only names the font; if you leave the first link out, pages fall back to the system font.
- Pin **exact versions**. jsDelivr caches tagged files permanently, so a pinned URL never changes under you. Updating is deliberately manual: change the version string in each project.

## Development

Open `demo.html` through a local web server, so the relative stylesheet path resolves:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000/demo.html
```

The toolbar switches theme, turns paperblade.css on and off (to compare with plain Blades) and turns on Blades' compact mode. The same states can be set in the URL: `?theme=dark`, `?compact`, `?plain`.

The tests open the demo in a real browser with [Playwright](https://playwright.dev/) and check computed styles, in light and dark mode:

```sh
npm ci
npx playwright install chromium   # once; or set PW_CHANNEL=chrome to use an installed Google Chrome
npm test
```

They run on GitHub Actions for every push and pull request.
After they pass on `main`, the demo is deployed to GitHub Pages. This needs a one-off setting: **Settings → Pages → Source: GitHub Actions**.

## Licence

MIT. See [LICENSE](LICENSE).
