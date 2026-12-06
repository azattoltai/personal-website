# From Jailau to Code — Azat Toltay

Personal website of Azat Toltay, 3rd-year Information Systems student at KBTU and future AI engineer.
Built for Software Engineering TSIS #01 ("Vibe-Coded Personal Website") with Claude Code as the AI coding assistant.

- Languages: Kazakh, Russian, English
- Style: minimal, light/dark theme, steppe-gold accent and a Kazakh ornament logo
- Stack: HTML, CSS, vanilla JavaScript (no frameworks, no build step)
- Hosting: InfinityFree (HTTPS subdomain) — URL: https://azat-toltay-page.gt.tc

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy
1. Make a release zip of `index.html`, `css/`, `js/`, `assets/`, `favicon.svg`.
2. InfinityFree control panel → File Manager → `htdocs/` → upload and extract.
3. Enable the free SSL certificate and open the `https://` URL.

## Documentation
| File | Content |
|---|---|
| `docs/01_requirements.md` | scope, FR/NFR, user stories, acceptance criteria, backlog, iterations |
| `docs/02_content_privacy.md` | content inventory, public/private/omitted, privacy & ethics risks |
| `docs/03_design.md` | sitemap, wireframes, architecture, design decisions |
| `docs/diagrams/*.mmd` | Mermaid source of UML diagrams |
| `docs/06_tests.md` | traceability table and test results |
| `docs/07_ai_log.md` | AI exchanges and agentic review |
| `AGENTS.md` | instructions for AI coding agents |

## License
Code: MIT. Photos and personal text: © Azat Toltay, all rights reserved. Icons are original SVG made in this repository.
