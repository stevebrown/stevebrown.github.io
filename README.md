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

## Images

Photos and app screens are in `public/images/<project>/` as AVIF, with WebP for older browsers, at several widths. Icons and illustrations are SVG in the same folders.

The full-size originals aren't in this repository. To add or replace a photo or screen:

1. Once per computer, create `.env` with the folder that holds the originals: `IMAGE_MASTERS="/path/to/originals"`.
2. Add the image to `scripts/image-sources.ts`.
3. Run `npm run images` and commit what it writes. Only new or changed originals are processed.

Show it on a page with `<Picture name="infocus-lp130/projector" alt="…" sizes="100vw" />` from `app/components/picture.tsx`. TypeScript checks the name.

This repository is public, so don't commit confidential images or text, even on a branch.

## Typefaces

Headings use Radio Canada Big and everything else uses Radio Canada. Both are open source and served from this site. They're set in `app/fonts.css`, and the `--font-display` and `--font-sans` tokens in `app/app.css` say where each is used.

Projects that come from a presentation keep its typefaces. Set `typeface` on the project in `app/data/projects.ts`:

| `typeface` | Headings | Everything else |
| --- | --- | --- |
| `united-healthcare` | Gelasio | Inter |
| `design-system-playbook` | Lato | Lato |
| `credit-union-research` | Roboto Slab | Lato |
| `credit-union-storefront` | Lexend | Lexend |

## Publishing

Every push to `master` is built, tested and published by `.github/workflows/deploy.yml`. If a test fails, nothing is published. Pull requests are only built and tested. In the repository's **Settings > Pages**, **Source** must be set to **GitHub Actions**.
