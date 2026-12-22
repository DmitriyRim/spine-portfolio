# Spine 2D Animator Portfolio

[Live website](https://dmitriyrim.github.io/spine-portfolio/) · [Русская версия](README.ru.md)

A bilingual portfolio for exploring Natalia Krainova’s Spine 2D animation work. Visitors can browse six featured reels, filter the animation gallery by category, or interact with a Spine character directly in the browser.

![Portfolio home](public/portfolio.jpg)

[About page screenshot](docs/about.jpg)

## Frontend work

The animation portfolio features Natalia Krainova’s work. The frontend implementation covers responsive layouts, bilingual navigation, video playback, keyboard interaction, Spine integration and automated deployment. The email address and LinkedIn URL are placeholders for the demo.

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

Run the build before the browser tests. Playwright checks language persistence, routing, filters, keyboard focus, playback of every gallery video and recovery when a media request returns HTML. Regression tests cover preview resumption, Russian heading widths, reduced motion and Chrome with WebGL disabled.

## Application structure

React 18, TypeScript, Vite, React Router 6 and CSS power the site. The shared layout handles route changes and section links. The language provider in `src/i18n/` reads the browser locale on first visit and saves the selected language locally.

- `src/data/showreels.data.ts` supplies Selected Works and the gallery.
- `src/data/animations.data.ts` extends the gallery with additional clips. Filters follow the available categories.
- `src/data/portfolio.ts` holds process steps and optional email, LinkedIn and recommendation links. Missing values hide the corresponding actions.

## Media and performance

The homepage preloads a 54 kB mobile background up to 560 px wide and a 196 kB desktop version on larger screens. Fonts are served locally. In three Lighthouse 13.9.1 mobile runs against the local production build, median LCP fell from 4.14 s to 2.29 s after optimizing the artwork. Total transferred data fell from 936 kB to 714 kB. These lab measurements depend on the test environment.

Place clips, short previews and WebP posters in `public/videos/`. Use `import.meta.env.BASE_URL` for public asset paths. Add both language versions of each title and description, then update the gallery count in the tests.

The gallery and native modal dialog share a video player with a retry action. IntersectionObserver pauses offscreen media. Previews respect reduced motion and pause while the dialog is open.

Visitors with reduced motion enabled or unavailable WebGL see a still frame. The interactive scarab loads Spine Player 4.3 when its stage enters view. Keep its JSON, atlas and texture together under `public/spine/works/`. The component disposes of the player on unmount. Focus the scarab and press Enter or Space to trigger its animation.

## GitHub Pages

The deployment workflow runs on pushes to `main` and manual dispatch. It sets `VITE_BASE_PATH` from the repository name, checks formatting and lint, builds the app and runs Playwright before uploading `dist/`. The build script generates an About entry point and a 404 fallback locally and in CI. To reproduce the hosted path locally, set `VITE_BASE_PATH=/spine-portfolio/` for both the build and test commands.
