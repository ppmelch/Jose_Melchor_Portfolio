# José Melchor — Portfolio

Personal portfolio site: plain HTML/CSS/JS, no build step, no backend and no
Streamlit dependency required to serve the site itself.

## Structure

```
index.html                  Home
about.html                  About / CV / tech stack / education
projects/                   One page per project
css/base.css                 Shared styles for every page (nav, footer, hero, project cards)
css/about.css                 Extra styles only used by about.html
js/menu.js                   Injects the shared nav/footer and handles
                              scroll state, active link, mobile menu
images/, José_Melchor_Resume.pdf
```

The nav and footer are generated once by `js/menu.js` and mounted into the
`<div id="site-nav"></div>` / `<div id="site-footer"></div>` placeholders
present on every page, so the header/footer only need to be edited in one
place. The script auto-detects whether a page lives at the site root or
inside `projects/` and builds every link with the correct relative path —
no absolute (`/...`) paths anywhere, so the site works both locally and
when deployed under a GitHub Pages project subpath.

The Quant Portfolio Optimization project has a live interactive demo hosted
separately on Streamlit Cloud (linked as an external "Live Demo" button);
the portfolio site itself does not depend on it being online.

## Run locally

Any static file server works, e.g.:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy (GitHub Pages, no backend needed)

1. Push this repo to GitHub.
2. Repo **Settings → Pages → Build and deployment → Source**: "Deploy from a
   branch".
3. Branch: `main`, folder: `/ (root)`. Save.
4. The site publishes at `https://<user>.github.io/<repo>/`.

No build step, server, or Streamlit instance is required.
