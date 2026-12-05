# App Hub

A static directory for launching your apps. No build tools or dependencies.

## Add an app

Edit `apps.js` and add an entry to the catalog.

```js
{ name: "My Tool", description: "What it does", url: "./apps/my-tool/" },
```

For an app hosted here, place its files under `apps/my-tool/` with an
`index.html` entry page. Use relative links for its assets so the app
works under a GitHub Pages repository path. For an app hosted elsewhere,
use its full HTTPS URL. Every visitor sees the catalog committed to GitHub.

## Publish

1. In **Settings → Pages**, select **Deploy from a branch**, choose
   **main** and **/(root)**, then select **Save**.
2. Open the URL shown in **Settings → Pages** once deployment finishes.

GitHub Pages serves static files. Keep credentials and private data out of
the repository and use a separate authenticated service for apps that need one.
