# T3. Software design

## 1. Sitemap
One page, eight sections reached by anchors (`#hero … #contact`). Source: `diagrams/sitemap.mmd`.

| Anchor | Section | Scene (background) | Content IDs |
|---|---|---|---|
| `#hero` | Hero | Jailau at dawn: mountains, grass, horses | C-01 |
| `#about` | About | Yurt (kiiz ui) with shanyrak | C-02, C-03, C-04 |
| `#education` | Education | Caravan road from Zhetisay to Almaty | C-05, C-06 |
| `#subjects` | Subjects | Kerege lattice and uyk poles — "structure of knowledge" | C-07 |
| `#projects` | Projects | Bazaar / trade road | C-08, C-09 |
| `#hobbies` | Hobbies & Activities | Alty bakan swing in the evening | C-10, C-11 |
| `#future` | Future | Night steppe sky with stars | C-12 |
| `#contact` | Contact | Dastarkhan (hospitality) | C-13 |

## 2. Wireframes
- Desktop: `wireframes/desktop.svg` (+ `desktop.png`)
- Mobile with opened burger menu: `wireframes/mobile.svg` (+ `mobile.png`)

## 3. UML models (editable Mermaid source)
- Sequence diagram — language switching: `diagrams/sequence_language_switch.mmd`
- Component / class diagram — page modules: `diagrams/components.mmd`

## 4. Architecture
Static client-only website. The browser downloads four kinds of files from InfinityFree over HTTPS:

```
index.html ──▶ css/style.css   (tokens, layout, scenes, ornaments)
           ──▶ js/i18n.js      (content dictionaries kk/ru/en)
           ──▶ js/main.js      (LanguageController, SceneController, NavController)
           ──▶ assets/         (photos, videos, favicon)
```
There is no server code and no database, so the attack surface is minimal (NFR-05).

**Page / component structure.** `index.html` contains the header (logo, nav, language buttons), `main` with eight `section[data-scene]` elements and a footer. Illustrations are inline SVG inside each section, ornaments are reusable SVG `<symbol>`s referenced with `<use>`.

**Navigation.** Fixed header with anchor links and smooth scrolling; on screens < 960 px the links move into a burger menu (`button[aria-expanded]`). The active link is highlighted by the same IntersectionObserver that changes scenes. A "back to top" button appears after the first screen.

**Language switching.** Every visible text element has `data-i18n="key"`; attributes such as `alt` and `aria-label` use `data-i18n-attr="alt:key"`. `LanguageController.apply(lang)` looks up the key in `I18N[lang]` and replaces `textContent`, then updates `<html lang>`, `document.title`, `meta[name=description]` and `aria-pressed` on the buttons. Priority: `?lang=` URL parameter → `localStorage` → `navigator.language` → `en`. The static HTML contains the English text so the page is readable even without JavaScript.

**Storage.** Only `localStorage["lang"]`. No cookies, no forms, no server storage.

**Scenes.** Each section has `data-scene="jailau|yurt|…"`. When a section is ≥ 50 % visible, `SceneController` sets `document.body.dataset.scene`; CSS variables (`--sky`, `--ground`, `--accent`, `--gold`) change with a 0.8 s transition. With `prefers-reduced-motion: reduce` transitions are disabled.

**Colour palette** (Kazakh ornament): deep blue `#0b3d6e` (sky, flag), gold `#d4a017` (sun, ornament), felt white `#f7f1e3` (yurt), red-brown `#8c2f1b` (carpet, tus kiiz), steppe green `#5b7f3a`.

## 5. Design decisions and trade-offs
| ID | Decision | Alternatives | Trade-off / reason |
|---|---|---|---|
| DD-01 | **One page with sections** instead of a multi-page site | 8 HTML pages; SPA with router | + simple to build, explain and test; language switch keeps position; the scroll story needs one continuous page. − one longer HTML file, less granular page titles (mitigated with active-section highlight). |
| DD-02 | **Client-side i18n with JSON-like dictionaries** (`data-i18n`) | Three copies of the page (`/kk/`, `/ru/`, `/en/`); PHP server-side translation | + one markup, content in one file, instant switch without reload, translations cannot drift structurally. − search engines see only the default English HTML; text flashes if JS is slow (mitigated: English fallback in HTML, small dictionary). |
| DD-03 | **Vanilla HTML/CSS/JS, no framework** | React + Vite (used in SlideCraft); Bootstrap/Tailwind | + no build step, works on InfinityFree directly, every line can be explained at the demo, small download. − more manual code for components; no ready UI kit. |
| DD-04 | **Inline SVG illustrations** instead of photos/stock images | Stock photos of yurts and horses; AI-generated raster images | + original (no copyright), sharp at any size, light, colours controlled by CSS variables. − drawing detailed scenes takes more time; style is simplified. |
| DD-05 | **mailto link instead of a contact form** | PHP form with e-mail sending | + no personal data stored, no spam/injection risk, no validation code. − visitor needs a mail client (GitHub link as alternative). |

## 6. Reuse and licences
| Reused element | Source | Licence |
|---|---|---|
| Own projects' videos (SlideCraft, Knowledge & Education) | Azat's own work | © Azat Toltay |
| Kazakh ornament motifs (qoshqar müiz — ram's horn) | Traditional public-domain motif, redrawn as SVG in this repo | MIT (drawing) |
| IntersectionObserver, localStorage | Standard Web APIs | — |
| System font stack | OS fonts, nothing downloaded | — |

No third-party libraries, frameworks or code snippets are included. If any are added later they must be listed here with their licence.
