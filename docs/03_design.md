# T3. Software design

## 1. Sitemap
One page, eight sections reached by anchors (`#hero … #contact`). Source: `diagrams/sitemap.mmd`.

| Anchor | Section | Layout (iteration 2) | Content IDs |
|---|---|---|---|
| `#hero` | Hero | Round avatar, name, role, intro, 2 buttons | C-01, C-03 |
| `#about` | About | Text + facts list | C-02 |
| `#education` | Education | Two-row timeline | C-05, C-06 |
| `#subjects` | Subjects | Two-column list | C-07 |
| `#projects` | Projects | Cards with video thumbnail → dialog | C-08, C-09 |
| `#hobbies` | Hobbies & Activities | Bento grid with SVG line icons | C-10, C-11 |
| `#future` | Future | Numbered goals | C-12 |
| `#contact` | Contact | Large e-mail + copy button, privacy box | C-13 |

Iteration 1 used a full-screen Kazakh-ornament illustration behind every section (jailau, yurt, caravan, kerege, bazaar, alty bakan, night steppe, dastarkhan); it was replaced in iteration 2 (see DD-06).

## 2. Wireframes
- Desktop: `wireframes/desktop.svg` (+ `desktop.png`)
- Mobile with opened burger menu: `wireframes/mobile.svg` (+ `mobile.png`)

## 3. UML models (editable Mermaid source)
- Sequence diagram — language switching: `diagrams/sequence_language_switch.mmd`
- Component / class diagram — page modules: `diagrams/components.mmd`

## 4. Architecture
Static client-only website. The browser downloads four kinds of files from InfinityFree over HTTPS:

```
index.html ──▶ css/style.css   (tokens, light/dark themes, layout)
           ──▶ js/i18n.js      (content dictionaries kk/ru/en)
           ──▶ js/main.js      (LanguageController, ThemeController, NavController, video dialog)
           ──▶ assets/         (photos, videos, favicon)
```
There is no server code and no database, so the attack surface is minimal (NFR-05).

**Page / component structure.** `index.html` contains the header (nav, language buttons, theme button, burger), `main` with eight `section` elements and a footer. Icons are reusable inline SVG `<symbol>`s referenced with `<use>`.

**Navigation.** Fixed header with anchor links and smooth scrolling; on screens < 960 px the links move into a burger menu (`button[aria-expanded]`). The active link is highlighted by an IntersectionObserver. A "back to top" button appears after the first screen.

**Language switching.** Every visible text element has `data-i18n="key"`; attributes such as `alt` and `aria-label` use `data-i18n-attr="alt:key"`. `LanguageController.apply(lang)` looks up the key in `I18N[lang]` and replaces `textContent`, then updates `<html lang>`, `document.title`, `meta[name=description]` and `aria-pressed` on the buttons. Priority: `?lang=` URL parameter → `localStorage` → `navigator.language` → `en`. The static HTML contains the English text so the page is readable even without JavaScript.

**Storage.** Only `localStorage["lang"]` and `localStorage["theme"]`. No forms, no server storage; the site sets no cookies (the host adds its own anti-bot cookie `__test`).

**Theme.** Colours are CSS variables. The default follows `prefers-color-scheme`; the theme button sets `<html data-theme="light|dark">` and saves it in `localStorage["theme"]`. A small inline script in `<head>` applies the saved theme before the first paint (no flash).

**Modern features.** Scroll progress bar; active menu item via IntersectionObserver; reveal-on-scroll; View Transitions API for language/theme switch (with fallback); native `<dialog>` for project videos (Esc, backdrop click, focus return); Clipboard API to copy the e-mail with an `aria-live` toast. Everything is disabled or instant with `prefers-reduced-motion: reduce`.

**Palette (iteration 2, "meadow green"):** background `#f7f7f2` / `#0c1411`, text `#14201a` / `#e4ece7`, one accent — `#047857` (light, 5.1:1 on the background) / `#34d399` (dark). The header logo was removed after owner review; the qoshqar-müiz ornament remains only in the favicon — a small reference to Kazakh culture.

## 5. Design decisions and trade-offs
| ID | Decision | Alternatives | Trade-off / reason |
|---|---|---|---|
| DD-01 | **One page with sections** instead of a multi-page site | 8 HTML pages; SPA with router | + simple to build, explain and test; language switch keeps position; the scroll story needs one continuous page. − one longer HTML file, less granular page titles (mitigated with active-section highlight). |
| DD-02 | **Client-side i18n with JSON-like dictionaries** (`data-i18n`) | Three copies of the page (`/kk/`, `/ru/`, `/en/`); PHP server-side translation | + one markup, content in one file, instant switch without reload, translations cannot drift structurally. − search engines see only the default English HTML; text flashes if JS is slow (mitigated: English fallback in HTML, small dictionary). |
| DD-03 | **Vanilla HTML/CSS/JS, no framework** | React + Vite (used in SlideCraft); Bootstrap/Tailwind | + no build step, works on InfinityFree directly, every line can be explained at the demo, small download. − more manual code for components; no ready UI kit. |
| DD-04 | **Inline SVG icons and ornament** instead of icon fonts/images | Icon library from a CDN; PNG icons | + original (no copyright), sharp at any size, inherit theme colour, no external requests. − each icon is drawn by hand. |
| DD-05 | **mailto link + copy button instead of a contact form** | PHP form with e-mail sending | + no personal data stored, no spam/injection risk, no validation code. − visitor needs a mail client (copy button and GitHub link as alternatives). |
| DD-06 | **Minimal design instead of illustrated scroll scenes** (iteration 2) | Keep the 8 full-screen Kazakh scenes | + content is in focus, faster load (8 large SVG scenes removed), easier to read on mobile, light/dark theme possible. − less "wow" effect and less national atmosphere (kept as the ornament logo and gold accent). |

## 6. Reuse and licences
| Reused element | Source | Licence |
|---|---|---|
| Own projects' videos (SlideCraft, Knowledge & Education) | Azat's own work | © Azat Toltay |
| Kazakh ornament motifs (qoshqar müiz — ram's horn) | Traditional public-domain motif, redrawn as SVG in this repo | MIT (drawing) |
| IntersectionObserver, localStorage | Standard Web APIs | — |
| System font stack | OS fonts, nothing downloaded | — |

No third-party libraries, frameworks or code snippets are included. If any are added later they must be listed here with their licence.
