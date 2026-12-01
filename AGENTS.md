# AGENTS.md — instructions for AI coding agents

Project: **"From Jailau to Code"**, the personal website of Azat Toltay (KBTU, Information Systems, 3rd year).
Course: Software Engineering, TSIS #01 "Vibe-Coded Personal Website".

## Scope
- One static page (`index.html`) with 8 sections: Hero, About, Education, Subjects, Projects, Hobbies & Activities, Future, Contact.
- Three languages: Kazakh (`kk`), Russian (`ru`), English (`en`). Every visible string, button, `title` and `meta description` must exist in all three.
- Kazakh ornament (ою-өрнек) visual style: the background "scene" changes while scrolling (jailau → yurt → caravan → kerege → bazaar → alty bakan → night sky → dastarkhan).
- No login, no database, no backend. No build step. Hosting: InfinityFree (static files over HTTPS).

## Out of scope / forbidden
- Do not add frameworks, npm packages, bundlers, trackers, analytics or third-party fonts/scripts loaded from CDNs.
- Do not publish: phone number, home address, grades, GPA, scholarship status, documents, private repository links, real names of other people.
- Do not invent achievements, numbers, quotes or links. If content is missing, leave a `TODO` in `docs/` and ask the owner.
- Do not use copyrighted images. All illustrations are original inline SVG drawn in this repo.
- Never commit secrets, FTP or hosting credentials.

## Structure
```
index.html          markup only; text comes from data-i18n keys
css/style.css       design tokens (CSS variables), layout, scenes, ornaments
js/i18n.js          dictionaries { kk, ru, en } — the single source of content
js/main.js          language switching, scene changes (IntersectionObserver), menu
assets/img, assets/video   optimized media (metadata stripped)
docs/               requirements, privacy, design, tests, AI log, diagrams (Mermaid)
```

## Conventions
- Semantic HTML (`header`, `nav`, `main`, `section`, `footer`), one `h1`, logical heading order.
- Every text node that the visitor sees has `data-i18n="section.key"`; attributes use `data-i18n-attr="attr:key"`.
- Language: `?lang=kk|ru|en` > `localStorage` > browser language > `en`. Update `<html lang>` and `document.title` on switch.
- Images need meaningful `alt` text (translated). Videos are `muted`, `playsinline`, `preload="none"` and have a poster.
- Respect `prefers-reduced-motion`. Contrast ratio at least 4.5:1 for body text.
- Mobile first; breakpoints 600px and 960px. No horizontal scroll at 320px width.
- UTF-8 everywhere. Check Kazakh letters: ә ғ қ ң ө ұ ү һ і.

## Commands
- Local preview: `python3 -m http.server 8000` then open http://localhost:8000
- Validate HTML: https://validator.w3.org/nu/ ; audit: Chrome Lighthouse (mobile + desktop).
- Release: `git tag v1.0` and zip the site files (without `docs/`, `.git/`) for upload to InfinityFree `htdocs/`.

## Acceptance criteria
See `docs/01_requirements.md` (FR, NFR, US, AC IDs). A change is done only when the related AC passes in `docs/06_tests.md`.
