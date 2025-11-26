# EXTRA-TIME (NamibiaSports)

Static multi-page site (HTML/CSS/JS) for Namibian sports. No build step required — open the files directly or serve with a static web server.

## Quick local preview

From project root (PowerShell):

```powershell
# start a local server on port 3000
http-server -p 3000
# then open http://localhost:3000
```

## Deploying (recommended workflow)

1. Create a GitHub repo and push this project.
2. Use Netlify or Vercel to connect the GitHub repo and deploy the `main` branch.

## Notes for deploy

- This is a static site; set publish folder to project root (no build command).
- All navigation uses relative links (e.g., `headlines.html`).

## Files of interest

- `index.html`, `headlines.html`, `latest-news.html`, `most-watched.html`, `fixtures.html`, `extra-time-tv.html`, `community.html`
- `script.js` — all interactive behaviour; functions named `initialize*` are invoked on `DOMContentLoaded`
- `style.css` — central stylesheet, dark theme with orange accent (`#ff7b00`)

## If you want me to push for you

I can prepare commits locally; to push remotely I need either:

- your confirmation and `gh` (GitHub CLI) installed and authenticated on this machine, or
- you'll create an empty repo on GitHub and share the repo URL so I can `git remote add origin` and push.
