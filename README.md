# Moaz Adam — Personal Portfolio

A fast, accessible, bilingual (`EN / AR`, `LTR / RTL`) static personal portfolio for **Moaz Adam**, built with pure semantic HTML5, CSS3, and Vanilla ES6+ JavaScript — zero frameworks, zero build tools, and zero npm dependencies.

- **Repository:** https://github.com/MoaazAdam/moazadam
- **Live Demo:** https://moazadam.vercel.app

## Screenshots

### Desktop
| Hero & Architecture | About & Pillars | Featured Projects |
| :---: | :---: | :---: |
| ![Hero Desktop](docs/screenshots/hero-desktop.png) | ![About Desktop](docs/screenshots/services-desktop.png) | ![Projects Desktop](docs/screenshots/projects-desktop.png) |

### Mobile
| Hero (Mobile) | Project Card (Mobile) | Tech Stack (Mobile) |
| :---: | :---: | :---: |
| <img src="docs/screenshots/hero-mobile.png" alt="Hero Mobile" width="280" /> | <img src="docs/screenshots/project-mobile.png" alt="Project Card Mobile" width="280" /> | <img src="docs/screenshots/stack-mobile.png" alt="Tech Stack Mobile" width="280" /> |

## Features
- **Pure Static Architecture:** Instant load, no backend or database required.
- **Light & Dark Themes:** Light mode by default, persisted in `localStorage` with `prefers-color-scheme` support.
- **Bilingual `EN / AR` Toggle:** Instant language and `LTR / RTL` layout switching powered by CSS logical properties and a centralized translation dictionary in `js/main.js`.
- **Optimized Project Previews & Lightbox:** Real desktop screenshots converted to WebP (+ PNG fallbacks) with explicit dimensions, category filters, live view switchers, and a click-to-enlarge image lightbox.
- **Refined Motion & Accessibility:** Scroll-progress bar, reveal animations, pointer-reactive spotlight and subtle 3D tilt, View Transitions on theme/language toggles, accessible mobile drawer, and full `prefers-reduced-motion` / `forced-colors` support.
- **SEO & GEO Ready:** Open Graph, Twitter Card, JSON-LD `@graph` (`Person`, `WebSite`, `ItemList`), `robots.txt`, `sitemap.xml`, and `llms.txt`.

## Project Structure
```text
Moaz Adam Portfolio/
├── index.html          # Semantic HTML5, SEO meta tags & JSON-LD
├── css/
│   └── style.css       # Design tokens, logical CSS, responsive layout & themes
├── js/
│   └── main.js         # Theme, EN/AR i18n, filters, preview switcher, lightbox & toast
├── assets/
│   ├── favicon.svg     # Geometric "MA" monogram
│   ├── og-image.png    # Open Graph preview image (1200x630)
│   └── images/         # Optimized WebP & PNG project screenshots
├── docs/
│   └── screenshots/    # Desktop & mobile README screenshots
├── robots.txt
├── sitemap.xml
├── llms.txt
└── README.md
```

## Run Locally
Serve the root folder using any static file server:

```bash
# Python
python -m http.server 8080

# Or Node.js
npx --yes serve .
```

Then open `http://localhost:8080` in your browser.

## Deployment
### Vercel
1. Push the folder to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/new) with **Framework Preset: Other**, **Build Command: (none)**, and **Output Directory: `.`**.
3. Or run `npx vercel --prod` from the project root.

### GitHub Pages
1. Push the repository to GitHub.
2. Go to **Settings → Pages**, select **Deploy from a branch** (`main`, `/ (root)`), and save.

### Netlify
1. Drag and drop the project folder into [Netlify Drop](https://app.netlify.com/drop) or connect your GitHub repo with no build command and publish directory `.`.

## Where to Edit Content
- **Domain URL:** Replace `https://moazadam.vercel.app` in `index.html`, `robots.txt`, and `sitemap.xml` with your live domain.
- **Copy & Translations:** Edit the `TRANSLATIONS.en` and `TRANSLATIONS.ar` objects in `js/main.js` (and default English fallback text in `index.html`).
- **Projects & Links:** Update project cards in `index.html` and matching entries in `js/main.js` and `llms.txt`.
- **Colors & Typography:** Adjust CSS custom properties in `:root` and `[data-theme='dark']` inside `css/style.css`.
