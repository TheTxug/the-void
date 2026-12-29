# THE VOID — Prototype 0.2

A small, installable web incremental game.

## Run locally
Open `index.html` in a browser. Core gameplay works locally; PWA installation and offline caching require HTTPS or localhost.

## Publish with GitHub Pages
1. Create a new GitHub repository (for example `the-void`).
2. Upload all files in this folder to the repository root.
3. In repository Settings → Pages, select **Deploy from a branch**.
4. Select `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish the site. The URL will be shown in Settings → Pages.

## Publish with Cloudflare Pages
Create a Pages project and upload the contents of this folder using Direct Upload. No build command is required; the output directory is the folder containing `index.html`.

## Notes
- Save data is stored in the browser's local storage.
- Use Records → Export Save to make a backup.
- Offline production is capped at 8 hours.
- This is an experimental prototype, not a finished commercial game.