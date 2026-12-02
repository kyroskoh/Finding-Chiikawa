# Security

## Reporting a vulnerability

Use a private GitHub security advisory if **Security → Advisories → Report a vulnerability** is available.
Otherwise contact the maintainer privately through [Kyros Koh's GitHub profile](https://github.com/kyroskoh).
Do not publish exploit details or personal data in a public issue.

## Privacy model

- **Gameplay stays in the browser.** Character selection, score, hints and the timer are held in memory. There is
  no game backend, account system, analytics, cookie use or persistent game storage in the app.
- **Artwork loads from the hosting origin.** Opening the page fetches the HTML and six local PNG files. GitHub Pages
  or another hosting provider may retain ordinary request logs under its own policies.
- **External links are explicit.** The author and source links navigate to GitHub only when clicked.
- **No secrets belong in this repository.** GitHub Pages publishes `dist/`; it must not contain credentials,
  personal information or private configuration.

## Deployment

CI needs read-only repository access. The deployment job requests `pages: write` and `id-token: write` for GitHub
Pages, with `contents: read`. It does not push commits or require a personal access token.
