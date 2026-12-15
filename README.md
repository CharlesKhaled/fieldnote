# Fieldnote

A small testnet bug-report builder. It turns a rough note into GitHub-ready Markdown with reproduction steps, expected and actual behavior, environment, and optional evidence. It is not affiliated with any testnet or protocol.

## Try it

Open the demo, choose **Load sample report**, and review the preview. Then replace the fictional example with a report of your own and copy or download the Markdown.

## Run locally

Requires Node.js 18+ for tests and Python 3 for the simplest local server. No package install or build step.

```sh
python3 -m http.server 8000
node --test report.test.mjs
```

Open http://localhost:8000. To host the app on GitHub Pages, deploy the root of the default branch from **Settings → Pages**. Keep the relative links as written so the site works under a repository path.

## How it works

- `report.mjs`: pure functions for Markdown, required-field count and safe download filenames.
- `app.mjs`: form, live preview, local draft persistence and export.
- `index.html` and `style.css`: responsive, keyboard-accessible interface.

The tool has no backend, analytics, wallet connection or API calls. Drafts stay in the current browser profile until cleared. It does not publish issues or validate on-chain transactions. Do not enter secrets or sensitive personal information. The example is fictional.

Built with AI assistance as a portfolio project.