# Nazerke Abdykhalyk — personal portfolio (TSIS #01)

Static portfolio built with HTML, CSS and vanilla JavaScript. The site supports Kazakh, Russian and English.

## Run locally
1. Open this folder in VS Code.
2. Open the integrated terminal.
3. Run `python3 -m http.server 8000`.
4. Open http://localhost:8000 in your browser.
5. Stop the server with `Control + C` in the terminal.

A local server is required because the language files are loaded with `fetch()`.

## Structure
- `index.html` — page structure
- `css/style.css` — layout and styling
- `js/main.js` — language switching and project preview dialog
- `i18n/` — Kazakh, Russian and English text
- `assets/images/` — personal photos and project screenshots

## Projects
- Mini Taxi Service — BIS team project; preview screenshot and repository link.
- StudyFlow — Web Development team project; repository link.
- LearnProof — SDG Impact Hackathon 2026 project; preview screenshot.

## Deployment
Upload the site files and folders to the hosting provider's web root (for InfinityFree, usually `htdocs/`). Keep the directory structure intact.
