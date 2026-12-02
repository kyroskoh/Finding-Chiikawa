# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the project
uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html). No tagged release has been published yet;
the deployment workflow tracks `main`.

## [Unreleased]

### Added
- Five distinct illustrated worlds: railway station, tropical water park, lantern festival, department store and ski resort.
- Chiikawa, Hachiware and Usagi artwork with different poses, scarves, hats and location-specific props.
- Three exact-match targets per round, shuffled crowds, hints, score, timer, pause and level selection.
- Crowds placed in mapped pedestrian areas, swimming pools, store aisles and snowy activity areas.
- Dependency-free Node tests for game logic, pan boundaries, viewport resizing and artwork references.
- CI on pushes and pull requests, plus a tested GitHub Pages deployment workflow on `main` and manual dispatch.
- Documentation following the structure used in `kyroskoh/nric-guesser`.
- Visible “Made with ❤️ by Kyros Koh” credit and source link in the app header, including mobile.

### Changed
- Replaced generic repeated stall layouts with five separate illustrated environments.
- Replaced simplified characters with artwork based on the supplied Chiikawa references.

### Fixed
- Panning stops at map boundaries; any axis smaller than the viewport stays centered.
- The canvas resizes without stretching its layout or resetting the current view unexpectedly.
- Compact mobile controls leave more room for the playable scene.
- Targets occupy their own crowd positions rather than overlapping an existing decoy.
- Target taps select the nearest character center within its visible bounds, avoiding interception by a neighboring hit box.
