# Contributing to Didar Versions

Thanks for helping improve Didar Versions. For bugs or feature requests, open an issue in this repository. For code changes, open a pull request against `master` and explain the user-facing effect.

## Development setup

Use Node.js 22 or newer:

```sh
npm ci
npm run lint
npm test
```

For local card generation, put `GITHUB_USERNAME` and `PAT_1` in an untracked `.env` file, then run `npm run generate-static-cards`. Never include tokens in a commit or issue.

## Pull requests

- Keep changes focused and update the README when behavior or options change.
- Add or update tests when changing application behavior.
- Run lint and the relevant tests before requesting review.
- Preserve existing MIT license notices when modifying code derived from this project.

New themes are paused for now. Changes that fix bugs, improve security, update dependencies, or improve documentation are welcome.
