# stevebrown.github.io

Steve Brown's portfolio, a static React site published at <https://stevebrown.github.io/>.

It uses [Vite](https://vite.dev), [React Router](https://reactrouter.com) to write each page out as HTML, [Base UI](https://base-ui.com) components and [Lucide](https://lucide.dev) icons.

## Run it locally

```bash
npm install
npm run dev
```

- `npm run build` writes the finished site to `build/client`.
- `npm run preview` serves that build.
- `npm run typecheck` checks the TypeScript.

## Add a project

Add an entry to `app/data/projects.ts`. The build creates its page at `/projects/<slug>/`.

This repository is public, so don't commit confidential images or text, even on a branch.

## Publishing

Every push to `master` is built and published by `.github/workflows/deploy.yml`. Pull requests are only built. In the repository's **Settings > Pages**, **Source** must be set to **GitHub Actions**.
