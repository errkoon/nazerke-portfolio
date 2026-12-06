# Nazerke Abdykhalyk — Personal Portfolio

A multilingual personal portfolio website created as part of the Software Engineering TSIS #01 assignment.

The website presents my education, coursework, projects, technical skills, interests, future plans, and professional contact links.

## Live Website

- InfinityFree: https://nazerke.infy.click 
- Alternative preview: https://nazerke-abdykhalyk.netlify.app/

## Features

- Three languages: Kazakh, Russian, and English.
- Language selection with saved preference.
- Responsive layout for desktop and mobile devices.
- Navigation menu with links to page sections.
- Education and completed/current/upcoming coursework.
- Project cards with screenshots, preview dialogs, and repository links.
- Technical skills and interests sections.
- Contact links: Email, GitHub, and LinkedIn.
- Privacy statement.
- Accessible skip navigation, image alternative text, and keyboard focus indicators.

## Technologies Used

- HTML5 — semantic page structure.
- CSS3 — styling, responsive layout, and visual design.
- Vanilla JavaScript — language switching, navigation, and project dialogs.
- JSON — multilingual content storage.
- Git and GitHub — version control and source code hosting.

No frontend framework or build tool is required.

## Project Structure

```text
nazerke-portfolio/
├── index.html
├── README.md
├── AGENTS.md
├── css/
│   └── style.css
├── js/
│   └── main.js
├── i18n/
│   ├── kk.json
│   ├── ru.json
│   └── en.json
└── assets/
    ├── fonts/
    └── images/


## Run Locally

A local HTTP server is required because the website loads translation files using JavaScript `fetch()`.

1. Open the project folder in VS Code.
2. Open the integrated terminal.
3. Run:

   ```bash
   python3 -m http.server 8000
   ```

4. Open http://localhost:8000 in your browser.
5. To stop the server, press Control + C.

## Multilingual Content

Translation files are stored in the `i18n/` directory:

- `kk.json` — Kazakh
- `ru.json` — Russian
- `en.json` — English

Keep translation keys consistent across all three files.

## Projects

- **Mini Taxi Service** — team project.
- **StudyFlow** — Web Development team project.
- **LearnProof** — AI for Education hackathon project.

## License

Created for educational and personal portfolio purposes. Third-party assets remain subject to their respective licenses.