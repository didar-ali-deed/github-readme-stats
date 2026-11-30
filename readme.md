# Didar Versions

![Didar Versions](assets/didar-versions.svg)

Didar Versions builds static profile cards from public GitHub data and publishes them to GitHub Pages. Add a generated card to your profile README with a Markdown image link.

## Quick start

After enabling Pages, add the generated SVGs to any README:

```md
![GitHub stats](https://didar-ali-deed.github.io/github-readme-stats/stats.svg)
![Top languages](https://didar-ali-deed.github.io/github-readme-stats/top-languages.svg)
```

The cards refresh daily and on pushes to `master`.

## Free GitHub Pages setup

1. Keep this repository public.
2. Open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
3. Open **Actions → Publish profile cards** and run the workflow once.
4. When it completes, use the SVG links above.

The workflow uses GitHub's temporary `GITHUB_TOKEN` to read public profile data. You do not need to create a paid account, add a personal token, or configure a secret. GitHub Pages and standard Actions runners are free for public repositories. See [Pages billing and availability](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages) and [Actions billing](https://docs.github.com/en/actions/concepts/billing-and-usage).

GitHub Pages serves static files, so these cards show the latest workflow snapshot rather than updating on every image request. The scheduled workflow refreshes them once a day.

## Available cards

| File | What it shows |
| --- | --- |
| `stats.svg` | Profile statistics, including commits, stars, pull requests, issues, and rank |
| `top-languages.svg` | Programming language usage across public repositories |

The [theme list](themes/README.md) shows available color themes. Set `CARD_THEME` in the workflow to choose one.

## Development

Requirements: Node.js 22 or newer and npm.

```sh
npm ci
npm run lint
npm test
```

To generate the cards locally, create an untracked `.env` file with `GITHUB_USERNAME` and a GitHub token in `PAT_1`, then run `npm run generate-static-cards`. The generated site is written to `dist/`.

## Contributing and support

Open bugs and feature requests in [GitHub Issues](https://github.com/didar-ali-deed/github-readme-stats/issues). Read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting a change. Report security issues privately using [GitHub Security Advisories](https://github.com/didar-ali-deed/github-readme-stats/security/advisories/new).

## License

Didar Versions is built from GitHub Readme Stats by Anurag Hazra and is distributed under the MIT License. See [LICENSE](LICENSE) for the original copyright and license terms.
