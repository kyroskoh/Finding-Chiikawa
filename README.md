# Finding Chiikawa

[![CI](https://github.com/kyroskoh/Finding-Chiikawa/actions/workflows/ci.yml/badge.svg)](https://github.com/kyroskoh/Finding-Chiikawa/actions/workflows/ci.yml)
[![Deploy](https://github.com/kyroskoh/Finding-Chiikawa/actions/workflows/deploy.yml/badge.svg)](https://github.com/kyroskoh/Finding-Chiikawa/actions/workflows/deploy.yml)
[![Web](https://img.shields.io/badge/web-HTML%20%2B%20JavaScript-F7DF1E?logo=javascript&logoColor=black)](dist)
[![Hosting](https://img.shields.io/badge/hosting-GitHub%20Pages-222222?logo=github&logoColor=white)](https://kyroskoh.github.io/Finding-Chiikawa/)
[![License](https://img.shields.io/badge/license-MIT%20%28code%29-blue)](LICENSE.md)

**Status:** Playable · **Author:** [Kyros Koh](https://github.com/kyroskoh) · **Repository:** [kyroskoh/Finding-Chiikawa](https://github.com/kyroskoh/Finding-Chiikawa) · **Changelog:** [CHANGELOG.md](CHANGELOG.md)

**A familiar face. Hundreds of little distractions.** Finding Chiikawa is a browser-based hidden-object game
inspired by crowded picture-book searches. Spot three exact Chiikawas by matching their scarf, pose, hat and prop,
with Hachiware and Usagi mixed into the crowd. Five illustrated places have different layouts, landmarks and activities.

Website: [kyroskoh.github.io/Finding-Chiikawa](https://kyroskoh.github.io/Finding-Chiikawa/).

| Area | Status |
|---|---|
| Five distinct illustrated worlds | ✅ |
| Three exact targets with similar-looking decoys | ✅ |
| Character poses, scarves, hats and themed props | ✅ |
| Drag to pan, bounded zoom and Fit scene | ✅ |
| Hints, timer, score, pause and shuffle | ✅ |
| Phone and desktop layouts | ✅ |
| Automated game and artwork checks | ✅ |

## Features

- **Five different places.** Explore a station, water park, night festival, department store and mountain resort.
- **Exact-match search.** Match the target card's pose, scarf, hat and prop. Similar friends can be decoys.
- **Props that fit the place.** Tickets and suitcases, ice cream and floats, lanterns and fans, shopping bags and gifts,
  hot cocoa and skis.
- **Natural crowds.** Characters gather in mapped pedestrian areas, store aisles, pools and ski runs.
- **Explore closely.** Drag on touchscreens or with a mouse. Use + / − or the mouse wheel to zoom; Fit scene resets it.
  Panning stops at the scene boundaries and centers any axis that fits within the viewport.
- **Replay.** Three hints per round; a hint deducts up to 50 points, while a miss deducts up to 15. Find all three
  targets to advance, choose a level directly, or shuffle to start a new round.
- **Browser-local play.** No account, game server, analytics or saved progress. Reloading starts a new session.

## Worlds

| Place | Landmarks | Search props |
|---|---|---|
| Grand Central Station | Trains, platforms, footbridge and ticket gates | Ticket, balloon, suitcase |
| Splash Island Water Park | Water slides, pirate ship, pools, beach and pier | Ice cream, float ring, bucket |
| Midnight Lantern Festival | Torii gate, food stalls, drum stage and koi pond | Dango, lantern, fan |
| Little Wonders Department Store | Rooftop dining, toy arcade, fashion and grocery floors | Shopping bag, balloon, gift |
| Snowpeak Mountain Resort | Gondolas, ski runs, chalets and skating pond | Cocoa, shovel, skis |

## Quick start

Open [the game](https://kyroskoh.github.io/Finding-Chiikawa/), or serve it locally:

```bash
git clone https://github.com/kyroskoh/Finding-Chiikawa.git
cd Finding-Chiikawa
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000. There are no dependencies or build steps. Edit `dist/index.html` directly;
keep the six PNG files alongside it. The relative asset paths also work under the GitHub Pages project subpath.

## Verification

With Node.js 22 or later:

```bash
npm test
```

Tests check startup, all five levels, unique targets, target recognition, hints, pause, shuffle, pan boundaries,
viewport resizing and local artwork references. These logic tests use a lightweight DOM/canvas stand-in;
visual rendering and real touch gestures still need browser checks.

GitHub Actions runs the checks on pushes and pull requests. The deploy workflow runs the same checks before
uploading `dist/` and deploying it to GitHub Pages on pushes to `main` or manual dispatch. It does not create
commits or add a bot author to the repository history.

### GitHub Pages setup

In **Settings → Pages → Build and deployment → Source**, select **GitHub Actions** once. Then open
**Actions → Deploy to GitHub Pages → Run workflow** if the initial deployment ran before Pages was enabled.
No deployment secrets are needed. The workflow uses the repository's `GITHUB_TOKEN` and GitHub's OIDC token.

## Repository layout

```text
dist/index.html              Game UI, canvas rendering and game logic
dist/characters.png          Character sprite sheet
dist/station.png             Station background
dist/waterpark.png           Water park background
dist/nightmarket.png         Lantern festival background
dist/departmentstore.png     Department store background
dist/skiresort.png           Mountain resort background
tests/game.test.mjs          Game behavior and artwork checks
package.json                 Dependency-free test command
.github/workflows/ci.yml     Checks on pushes and pull requests
.github/workflows/deploy.yml Checks and GitHub Pages deployment
```

## Documentation

- [CHANGELOG.md](CHANGELOG.md): notable changes
- [CONTRIBUTING.md](CONTRIBUTING.md): development and verification
- [SECURITY.md](SECURITY.md): security reports and privacy model
- [LICENSE.md](LICENSE.md): MIT license for code; artwork and character rights notice

## Artwork and credits

Unofficial fan-made game. Chiikawa, Hachiware and Usagi belong to their respective rights holders; this project
is not affiliated with or endorsed by them. Scene illustrations and the character sheet were generated for this
project. The software license does not grant rights to third-party character designs or trademarks.

## Support

- 🐛 Issues: [GitHub Issues](https://github.com/kyroskoh/Finding-Chiikawa/issues)
- 🔒 Security: see [SECURITY.md](SECURITY.md)

---

Made with ❤️ by [Kyros Koh](https://github.com/kyroskoh)
