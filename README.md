# SanctumCraft Wiki

Starlight documentation source for the public SanctumCraft wiki.

## Edit content

Pages live in `src/content/docs/`. The theme lives in `src/styles/custom.css`. To add a Player Guides navigation item, create a Markdown page under `src/content/docs/guides/` and add its slug to the `Player Guides` list in `astro.config.mjs`. For example, `guides/commands.md` uses the slug `guides/commands`.

Keep internal SanctumBrain project notes and credentials out of this public repository. Copy only reviewed player-facing content into the wiki.

## Build and publish

With Node.js installed, run `npm install` and `npm run build` to generate the static site in `dist/`. The GitHub Pages workflow in `.github/workflows/pages.yml` builds and publishes `dist/` when changes are pushed to `main`. In the GitHub repository settings, choose **GitHub Actions** as the Pages source.

Before pointing `wiki.sanctumcraft.com` to GitHub Pages, test the GitHub-hosted site and configure the custom domain in GitHub Pages. Keep the current site running until that cutover succeeds.

The initial GitHub Pages preview is configured at `https://m91.github.io/sanctum-wiki/`. The `site` and `base` settings in `astro.config.mjs` will change when the custom domain moves to GitHub Pages.
