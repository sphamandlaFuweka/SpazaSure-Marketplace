# SpazaSure Marketplace

Static website for the SpazaSure Marketplace, published with GitHub Pages.

## Project structure

```text
.
├── index.html                  # Marketplace landing page
├── news.html                   # Curated consumer-safety news hub
├── CNAME                       # Custom domain for GitHub Pages
├── google1a55954a9be2b908.html # Search Console verification
└── assets/
    ├── css/                    # Page stylesheets
    ├── fonts/                  # Font source archive
    ├── images/                 # Logos, gallery photos, and design images
    └── js/                     # Page scripts
```

Keep `index.html`, `CNAME`, and the verification file at the repository root
because the site is published from the root of the `main` branch.

The manually curated consumer-safety hub is `news.html`. It focuses on South
African incidents and combines journalism, official updates, analysis,
fact-checks and source-provided videos. Keep dates, attributions and the
original scope of statistics clear when updating its links.

## Local preview

Open `index.html` in a browser, or serve the project root with any static HTTP
server. No build step or package installation is required.