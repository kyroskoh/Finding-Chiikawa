# Contributing

Bug reports, fixes and new features are welcome.

1. Open an issue for substantial changes, then create a branch named `<type>/<short-kebab-description>`, such as
   `feature/new-level` or `fix/touch-panning`.
2. Edit `dist/index.html` directly. It is the source file, with no build step. Keep the six PNG assets in `dist/`.
3. Code rules:
   - Keep gameplay browser-local, without analytics or unnecessary dependencies.
   - Keep asset paths relative so the app works under `/Finding-Chiikawa/` on GitHub Pages.
   - Preserve character silhouettes and make target cards match the characters in the scene exactly.
   - Keep crowd zones aligned with the background artwork and avoid placing targets inside scenery.
   - Check phone widths (360 px) as well as desktop; check drag, zoom, Fit scene and resize behavior.
4. Add or update meaningful behavior checks in `tests/game.test.mjs`, then run `npm test` with Node.js 22 or later.
   Logic tests do not replace visual and touch checks in a browser.
5. Add an entry under **[Unreleased]** in `CHANGELOG.md`.
6. Commit as yourself with a short imperative subject and a wrapped body explaining the change.
7. Open a pull request with a `## Changes` section of up to three bullets and a `## Verification` paragraph stating
   what was tested and what remains untested. CI runs the same checks; Pages deploys only from `main`.

## Artwork

Do not assume the software's MIT license covers the third-party characters or trademarks. Identify the origin of
new artwork and any applicable permissions when proposing asset changes.
