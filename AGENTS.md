# AGENTS.md
Scope: single-page personal portfolio, no backend, no login, no forms. Languages: Kazakh, Russian and English. All content lives in i18n/{kk,ru,en}.json with identical structural keys.
Rules: never invent facts about the author; no new dependencies; preserve accessible keyboard interaction and responsive layout. Project screenshots are supplied by the author.
Run locally: `python3 -m http.server 8000` from this folder, then open http://localhost:8000.
Acceptance: all 3 languages complete; language switching works; project preview dialog opens/closes; no horizontal scroll at 390px; visible keyboard focus; reduced motion respected.
