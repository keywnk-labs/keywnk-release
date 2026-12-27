# keywnk

Run `bun install` and `bun run dev` to preview the landing page at [localhost:3000](http://localhost:3000).

- Edit the page in `src/routes/index.tsx` and the title and description in `src/routes/__root.tsx`.
- Shared styles live in `src/styles.css`. Page-specific styles live in `src/landing.css`.
- The desktop screenshots in `public/workspace.png` and `public/commands.png` use sample data. The dark versions have a `-dark` suffix. All four images are 960 × 640.
- Run `bun run build` and deploy the contents of `dist/client/` to the site root.
- A push to `main` puts the site on GitHub Pages (`.github/workflows/pages.yml`). It is under the name of the repository there, so the build takes `SITE_BASE=/keywnk-release`. Use `asset("name")` from `src/base.ts` for a file in `public/`, and `Link` for a page.
