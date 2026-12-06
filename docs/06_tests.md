# 06 — Testing, security and quality (T6)

Test date: 06.12.2026. Build under test: `main` after the agentic-review fixes (see `08_agentic_review.md`).
Environment: macOS, Google Chrome (desktop + DevTools device emulation 320 / 375 px), Chromium-based browser pane, local server `python3 -m http.server 8000`, Lighthouse 12 (headless Chrome).
Results: **P** = passed, **F** = failed, then fixed and re-tested, **—** = still to run.

## 1. Test cases

| ID | Area | Steps | Expected | Actual | Result |
|---|---|---|---|---|---|
| T-01 | Language via URL | Open `/?lang=ru` | `<html lang="ru">`, Russian title | `lang=ru`, title "Азат Толтай — студент КБТУ, будущий AI-инженер" | P |
| T-02 | Language switching | Click ҚАЗ / РУС / ENG in the header | All text, title, meta description, `aria-label`s change without reload; choice stored | `lang`, title, nav ("Образование"/"Білім"/"Education") change; `localStorage.lang` updated | P |
| T-03 | Language/theme persistence | Choose RU + dark, reload `/` without parameters | Opens in RU, dark theme | `lang=ru`, `data-theme=dark` | P |
| T-04 | Navigation | Menu → "Education" / "Contact" | Page scrolls to the section, header does not cover the heading | `#contact` top = 72 px (below the sticky header) | P |
| T-05 | Responsive layout | Width 320, 375, 1440 px | No horizontal scroll | `scrollWidth == innerWidth` (320 and 375); no overflowing elements | P |
| T-06 | Burger menu (mobile) | 375 px → burger → link | Menu opens with all 8 links, closes after a link click, `aria-expanded` toggles | 8 links, `aria-expanded` true → false | P (F before R-01: Home link missing) |
| T-07 | Video dialog | Projects → play on SlideCraft → Esc | Dialog opens, video loads, Esc closes, video pauses, focus returns to the thumbnail | `open=true`, `slidecraft.mp4`, no media error; after close `paused=true`, focus returned | P |
| T-08 | Private links | Inspect project cards | No link to a private repository; KandE shows guest demo + code | External links: SlideCraft, Render demo, GitHub profile only | P |
| T-09 | Theme | Toggle theme button | Colours switch, choice stored, browser `theme-color` follows | bg `rgb(12,20,17)`, `theme=dark`, meta `#0c1411` | P (meta sync added after R-05) |
| T-10 | Reduced motion | Code + CSS inspection with `prefers-reduced-motion: reduce` | No reveal / View Transition animations | `@media (prefers-reduced-motion: reduce)` disables transitions; JS reads the setting on every switch | P |
| T-11 | Contact & privacy | Contact section | `mailto:a_toltay@kbtu.kz`; no phone, address, GPA anywhere | mailto correct; regex search of page text: no phone, no GPA | P |
| T-12 | Keyboard | Tab from page top | Skip link first, then language, theme, menu; visible focus; hidden "back to top" not focusable | Order: skip link → ҚАЗ → РУС → ENG → theme → menu; `.to-top` `visibility:hidden` at the top | P (F before R-04) |
| T-13 | Alternative text | Inspect images in KK | Content image has alt in the current language; decorative thumbs empty alt + labelled button | "Азат Толтай бүгін: …"; thumbs `alt=""`, buttons labelled "… промо-видеосы" | P |
| T-14 | Copy e-mail | Click the copy button | Address copied, toast "E-mail скопирован" announced (`role=status`) | Toast shown, clipboard contains the address | P |
| T-15 | Error handling | Trigger copy without a user gesture (Clipboard API rejects) | Friendly message, no crash | Toast "Не удалось скопировать — выделите адрес вручную"; no console errors | P |
| T-16 | Lighthouse mobile | Lighthouse, mobile preset, `?lang=kk` | Performance ≥ 85, Accessibility ≥ 90 (NFR-03, NFR-06) | Before fix: Perf **71**. After R-12: Perf 99–100, A11y 100, Best practices 100, SEO 100; LCP 1.7 s, CLS 0 | P (F before R-12) |
| T-17 | Lighthouse desktop / page weight | Lighthouse desktop | All ≥ 90; first load ≤ 1.5 MB | 100 / 100 / 100 / 100; 179 KB without videos | P |
| T-18 | i18n completeness | Script: compare key sets of `en`, `ru`, `kk`; find untranslated Latin text | Identical keys, no empty or untranslated values | 91 keys in each language; "AI engineering" and nav `aria-label` were untranslated → fixed | P (F before fix) |
| T-19 | Security / links | Inspect code and repo | All external links `rel="noopener noreferrer"`, no `innerHTML`, `?lang` whitelisted, no secrets in history | Confirmed; history scan for keys/tokens: none; personal e-mail removed from commit metadata | P |
| T-20 | External links alive | Open SlideCraft, Render demo, GitHub | Pages open over HTTPS | All open; Render guest demo logs in with `GUEST2026`, write requests → 403 | P |
| T-21 | Browser compatibility | Tester opened the public URL on their own phone (link sent in a messenger) | Same layout and behaviour as in Chrome | Layout, language switch, menu and video worked on the tester's phone; the copy button failed (D-11). Desktop Chrome and the Chromium browser pane: all pass | P after D-11 fix (F first) |
| T-22 | Deployed site | Open https://azat-toltay-page.gt.tc; check all 3 languages, assets, videos, Kazakh letters, cookies | Everything as locally, padlock shown, no mixed content | HTTPS works, no `http:` resources; KK/RU/EN switch (`lang`, title, headings); CSS/JS/images/videos 200. Host sets `__test` cookie → privacy text corrected | P (privacy text F first) |
| T-23 | User test (another person) | A university friend got the link and 4 tasks: switch to Kazakh, find the school, watch a project video, copy the e-mail | Tasks done without help; comments recorded | Tasks 1–3 done without help, "everything is clear". Task 4 failed: pressing "copy e-mail" did not copy. No other errors noticed | P after D-11 fix (F first) |

## 2. Traceability (acceptance criteria → tests)

| AC | Requirement(s) | Test(s) | Result |
|---|---|---|---|
| AC-01 | FR-02, NFR-09 | T-01, T-02, T-18 | P |
| AC-02 | FR-03 | T-03 | P |
| AC-03 | FR-04, FR-05 | T-04, T-06 | P |
| AC-04 | FR-06 | T-18 (6 subjects × title + description in 3 languages) | P |
| AC-05 | FR-07, FR-13 | T-07 | P |
| AC-06 | FR-07, NFR-04 | T-08 | P |
| AC-07 | FR-04, NFR-01 | T-05, T-06 | P |
| AC-08 | FR-11 | T-03, T-09 | P |
| AC-09 | NFR-03 | T-10 | P |
| AC-10 | FR-10, FR-14, NFR-04 | T-11, T-14, T-15 | P |
| AC-11 | NFR-03 | T-12 | P |
| AC-12 | NFR-03 | T-13, T-16 | P |
| — | NFR-05 Security | T-19, T-22 (HTTPS) | P |
| — | NFR-06 Performance | T-16, T-17 | P |
| — | NFR-08 Compatibility | T-16, T-17, T-21 | P |

## 3. Defects found and corrected

| ID | Found by | Defect | Fix | Re-test |
|---|---|---|---|---|
| D-01 | T-18 | "AI engineering" left in English in KK/RU; nav `aria-label="Main"` only in English | Translated, new key `nav.main` | T-18 P |
| D-02 | Manual | Browsers kept old JS/CSS after an update | `?v=` version on CSS/JS links | T-02 P |
| D-03 | T-16 | Mobile Performance 71 < 85: hero waited for the reveal animation (late LCP) | Hero excluded from reveal (R-12) | T-16 P (99–100) |
| D-04 | Review R-04 / T-12 | Invisible "back to top" received keyboard focus | `visibility:hidden` until shown | T-12 P |
| D-05 | Review R-01 / T-06 | Menu had 7 links, FR-04 requires 8 | Added "Home" link | T-06 P |
| D-06 | Review R-03 | Privacy text said only language is stored, theme is stored too | Text updated in 3 languages | T-11 P |
| D-09 | T-22 | Privacy statement said "no cookies", but InfinityFree sets `__test` | Statement corrected in KK/RU/EN | T-22 |
| D-10 | Console check | Fast repeated language clicks left an uncaught `AbortError` (skipped View Transition) in the console | Rejection of `transition.ready` caught | 5 rapid switches: no console errors |
| D-11 | T-23 (friend) + owner re-test | "Copy e-mail" did nothing on the tester's phone, and after the first fix it still failed for the owner: the code waited for the async Clipboard API to fail and only then tried the fallback, but by that time Safari / Firefox / in-app browsers no longer treat it as a user click | v1.1: fallback added; v1.2: the hidden `<textarea>` + `execCommand("copy")` now runs first, synchronously inside the click, then the Clipboard API, then the address is selected for manual copy | Real click: `copy` event with `a_toltay@kbtu.kz`, toast "E-mail скопирован"; on the live site the Clipboard API was denied by permission, and the fallback still copied |
| D-07 | Earlier (iteration 2) | Demo of the curator platform showed a 403 toast (client auto-recording) | Auto-recording off in the demo workspace | T-20 P |

## 4. Security and dependability review

- **HTTPS**: InfinityFree free SSL; the site is opened only through `https://` (to be confirmed in T-22). The curator demo on Render is HTTPS by default.
- **Input validation**: the site has no forms; the only input is `?lang`, checked against a whitelist. The curator platform validates name/e-mail/password on the server, hashes passwords with scrypt + salt, rate-limits login (10 / 15 min), and the guest session is read-only (403 on writes).
- **Secrets**: none in either repository (history scanned); the curator repo is private; commit metadata uses the GitHub noreply address.
- **Graceful failure**: clipboard failure shows a hint (T-15); videos load only on demand; without JavaScript all content is still readable in English.
- **Backup**: source in GitHub (`azattoltai/personal-website`) + local copy + `site-upload.zip` release archive.
