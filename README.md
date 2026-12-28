# stevebrown.github.io

Steve Brown's portfolio, a static React site published at <https://stevebrown.github.io/>.

It uses [Vite](https://vite.dev), [React Router](https://reactrouter.com) to write each page out as HTML, [Base UI](https://base-ui.com) components, [Lucide](https://lucide.dev) icons and [Tailwind CSS 4](https://tailwindcss.com). Colors, fonts and other design tokens go in `app/app.css`.

## Run it locally

```bash
npm install
npm run dev
```

- `npm run build` writes the finished site to `build/client`.
- `npm run preview` serves that build the way GitHub Pages does.
- `npm test` builds the site and tests it in Chrome and iPhone-sized Safari.
- `npm run test:ui` does the same in Playwright's visual test runner.
- `npm run typecheck` checks the TypeScript.

The first time, run `npx playwright install chromium webkit` to download the test browsers.

## Add a project

Add an entry to `app/data/projects.ts`. The build creates its page at `/projects/<slug>/`.

This repository is public, so don't commit confidential images or text, even on a branch.

## Publishing

Every push to `master` is built, tested and published by `.github/workflows/deploy.yml`. If a test fails, nothing is published. Pull requests are only built and tested. In the repository's **Settings > Pages**, **Source** must be set to **GitHub Actions**.
