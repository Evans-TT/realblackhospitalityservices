# Real Black Hospitality Services

Static website for Real Black Hospitality Services and Real Hair Studio. Requires Node.js 20 or newer. No package installation or backend is needed.

## Build and preview

- `npm run dev` builds the site and serves it at http://localhost:3000.
- `npm run build` produces `dist/`.
- `npm run build:pages` builds and moves `dist/` to `docs/`.
- `npm run preview` serves the exact `docs/` output at http://localhost:3000.

Page content and navigation are in `src/`. Styles, browser interactions and media are in `public/`. Refresh the build after editing these files.

## GitHub Pages

Publish from the `main` branch and `/docs` folder in the repository’s Pages settings. Commit the generated `docs/` folder alongside the source. The build copies `public/CNAME` into `docs/CNAME` for `realblackhospitalityservices.com`.

Review the proposed enquiry address in `src/content.mjs` before publishing. The contact link opens the visitor’s email app.
