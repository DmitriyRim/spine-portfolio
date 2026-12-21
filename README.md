# Spine 2D Animator Portfolio

[Live website](https://dmitriyrim.github.io/spine-portfolio/) · [Русская версия](README.ru.md)

A bilingual portfolio for exploring Natalia Krainova’s Spine 2D animation work. Visitors can browse six featured reels, filter the animation gallery by category, or interact with a Spine character directly in the browser.

## Local development

Use Node.js 22.13+ on the 22.x line or Node.js 24, npm and Google Chrome for browser tests.

```sh
npm ci
npm run dev
```

| Command                  | Purpose                                                                   |
| ------------------------ | ------------------------------------------------------------------------- |
| `npm run typecheck`      | Check application types with TypeScript in strict mode                    |
| `npm run lint`           | Check TypeScript and React Hooks                                          |
| `npm run prettier:check` | Check formatting without writing files                                    |
| `npm run prettier`       | Format project files                                                      |
| `npm run build`          | Type-check and build production assets in `dist/`                         |
| `npm run preview`        | Serve the existing production build locally                               |
| `npm run test:e2e`       | Start a preview server on port 4173 and test the existing build in Chrome |

Run the build before the browser tests. Playwright checks language persistence, routing, filters, keyboard focus, playback of every gallery video and recovery when a media request returns HTML.

## Application structure

React 18, TypeScript, Vite, React Router 6 and CSS power the site. The shared layout handles route changes and section links. The language provider in `src/i18n/` reads the browser locale on first visit and saves the selected language locally.

- `src/data/showreels.data.ts` supplies Selected Works and the gallery.
- `src/data/animations.data.ts` extends the gallery with additional clips. Filters follow the available categories.
- `src/data/portfolio.ts` holds process steps and optional email, LinkedIn and recommendation links. Missing values hide the corresponding actions.

## Media and performance

Place clips, short previews and WebP posters in `public/videos/`. Use `import.meta.env.BASE_URL` for public asset paths. Add both language versions of each title and description, then update the gallery count in the tests.

The gallery and native modal dialog share a video player with a retry action. IntersectionObserver pauses offscreen media. Previews respect reduced motion and pause while the dialog is open.

The interactive scarab loads Spine Player 4.3 when its stage enters view. Keep its JSON, atlas and texture together under `public/spine/works/`. The component disposes of the player on unmount. Focus the scarab and press Enter or Space to trigger its animation.

## GitHub Pages

The deployment workflow runs on pushes to `main` and manual dispatch. It sets `VITE_BASE_PATH` from the repository name, checks formatting and lint, builds the app and runs Playwright before uploading `dist/`. The build includes an About entry point and a 404 fallback in CI. To reproduce the hosted path locally, set `VITE_BASE_PATH=/spine-portfolio/` for both the build and test commands.
