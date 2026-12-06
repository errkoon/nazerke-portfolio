
# AGENTS.md

## Project Overview

This repository contains a personal portfolio website created for the Software Engineering TSIS #01 assignment.

The website presents the author's education, projects, technical skills, interests, and contact information. It supports Kazakh, Russian, and English.

## Project Scope

The website must:

- Provide the main portfolio sections.
- Support all three languages.
- Allow users to switch languages from the website navigation.
- Display correctly on desktop and mobile devices.
- Provide working navigation and external links.
- Include a privacy statement.
- Keep personal information limited to what the author has approved for publication.

## Project Structure

- `index.html` — main HTML document.
- `css/` — styles and responsive layout.
- `js/` — website functionality and language switching.
- `i18n/` — language translation files.
- `assets/` — images, logos, and other visual resources.

## Development Guidelines

### HTML
- Use semantic HTML elements.
- Maintain a clear heading structure.
- Provide meaningful alternative text for informative images.
- Keep navigation accessible.

### CSS
- Keep styles organized and reusable.
- Use responsive layouts.
- Avoid unnecessary inline styles.
- Check the layout on mobile and desktop screens.

### JavaScript
- Keep functionality organized and readable.
- Avoid unnecessary dependencies.
- Handle missing translation data gracefully.
- Ensure language switching works without breaking navigation.

### Translations
- Maintain separate translation files for Kazakh, Russian, and English.
- Keep the structure and translation keys consistent.
- Use UTF-8 encoding.
- Do not leave essential interface elements untranslated.

### Privacy and Security
- Do not expose passwords, API keys, tokens, or private credentials.
- Do not publish private personal information without permission.
- Validate user input if forms are introduced.
- Avoid unnecessary collection of visitor data.

## Running the Project

1. Open the project folder in Visual Studio Code.
2. Start the website using the Live Server extension.
3. Open the local address in a browser.
4. Check the browser console for errors.

A local development server is recommended because the website loads translation files from JSON resources.

## Testing and Acceptance Criteria

Before accepting any changes, verify that:

- The main page loads without errors.
- All main navigation links work.
- Kazakh, Russian, and English language switching works.
- Essential content is translated in all three languages.
- Images and other assets load correctly.
- External project and contact links work.
- The layout is usable on mobile and desktop screens.
- No private credentials or unintended personal information are exposed.
- The privacy statement is present.

## Change Management

- Keep changes focused on the requested task.
- Do not remove existing website sections or features without approval.
- Preserve the existing visual design unless a redesign is requested.
- Avoid adding unnecessary packages or dependencies.
- Use clear and descriptive Git commit messages.
- Test changes before committing them.
