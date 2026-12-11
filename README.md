# paperblade.css

![Run tests](https://github.com/<github-user>/paperblade.css/actions/workflows/test.yml/badge.svg)

A Notion-inspired theme for [Blades CSS](https://blades.dev/).

## Development

Open `demo.html` through a local web server, so the relative stylesheet path resolves:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000/demo.html
```

The toolbar switches theme and turns on Blades' compact mode. The same states can be set in the URL: `?theme=dark`, `?compact`.

The tests open the demo in a real browser with [Playwright](https://playwright.dev/) and check computed styles, in light and dark mode:

```sh
npm ci
npx playwright install chromium   # once; or set PW_CHANNEL=chrome to use an installed Google Chrome
npm test
```

They run on GitHub Actions for every push and pull request.

## Licence

MIT. See [LICENSE](LICENSE).
