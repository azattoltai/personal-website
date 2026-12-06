# T1. Requirements baseline and Agile plan

## 1. Vision
"From Jailau to Code" is a minimal one-page personal website that tells the story of Azat Toltay — from Zhetisay in the south of Kazakhstan to KBTU and a future in AI engineering. (Iteration 1 used Kazakh-ornament scroll scenes; iteration 2 switched to a minimal modern design — see §10.)

## 2. Target audience and user goals
| Audience | Goal on the site |
|---|---|
| KBTU teacher / reviewer | Check education, completed subjects, projects and engineering quality quickly |
| Potential employer or internship mentor | Understand skills, projects, interests and how to contact Azat |
| Classmates and friends | See projects and activities, contact Azat |
| Clients of small services (presentations) | See SlideCraft and get a contact |

## 3. Scope
**In scope:** one static page with 8 sections (Hero, About, Education, Subjects, Projects, Hobbies & Activities, Future, Contact); Kazakh / Russian / English; desktop and mobile; light/dark theme; two project demo videos in a dialog; copy-to-clipboard e-mail; privacy statement; deployment on InfinityFree over HTTPS.

**Exclusions:** authentication and private areas; database; contact form with server storage (a `mailto:` link is used instead); blog; CMS; paid hosting or domain; additional languages.

## 4. Constraints
- Free InfinityFree hosting: static files, 10 MB per file limit, no Node.js.
- No paid subscriptions; AI assistant: Claude Code.
- Deadline: 06.12.2026 23:59; individual work.
- Only truthful information that the owner agreed to publish (see `02_content_privacy.md`).

## 5. Risks
| ID | Risk | Mitigation |
|---|---|---|
| R-01 | Oversharing personal data | Content classification public/private/omitted, review before launch |
| R-02 | Wrong or unnatural translations | Owner reviews all KK/RU text; consistent glossary |
| R-03 | Heavy animations and videos slow down mobile | SVG instead of images, lazy video (`preload="none"`), reduced-motion mode |
| R-04 | AI generates fabricated claims or placeholder text | AGENTS.md rule, manual content review (T7) |
| R-05 | InfinityFree limits (file size, SSL delay) | Compressed videos < 5 MB, deploy early (4 Dec) |
| R-06 | Kazakh letters broken on hosting | UTF-8 meta + test on deployed site |

## 6. Functional requirements
| ID | Requirement |
|---|---|
| FR-01 | The site shows a Hero section with name, short introduction and a visible language selector. |
| FR-02 | The visitor can switch between Kazakh, Russian and English from any section; the choice is applied to all text, `<html lang>`, page title and meta description. |
| FR-03 | The selected language is remembered between visits (localStorage) and can be set by URL `?lang=`. |
| FR-04 | A navigation menu links to all 8 sections; on mobile it collapses into a burger menu. |
| FR-05 | The Education section shows KBTU (major Information Systems, 3rd year) and the previous school (No. 1 school-gymnasium named after M. Gorky, Zhetisay, graduated 2024 with honours). |
| FR-06 | The Subjects section lists completed subjects, each with a short description of what was learned. |
| FR-07 | The Projects section presents at least 2 projects with description, technologies, demo video and a link only if the project is public. |
| FR-08 | The Hobbies & Activities section shows interests, small business experience and volunteering. |
| FR-09 | The Future section describes study and career plans (AI engineering). |
| FR-10 | The Contact section gives an e-mail link, GitHub link and a short privacy statement. |
| FR-11 | The visitor can switch between light and dark theme; by default the system preference is used and the choice is remembered. |
| FR-12 | A scroll progress bar, the active section highlight in the menu and a "back to top" control help orientation. |
| FR-13 | Project demo videos open in a modal dialog that can be closed with the button, Esc or a click outside; focus returns to the project card. |
| FR-14 | The e-mail address can be copied with one click; a toast confirms the result. |

## 7. Non-functional requirements
| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | Layout works without horizontal scroll from 320 px to 1920 px width. |
| NFR-02 | Usability | Any section is reachable in at most 2 clicks/taps; the language selector is always visible in the header. |
| NFR-03 | Accessibility | WCAG 2.1 AA basics: alt text, contrast ≥ 4.5:1, keyboard navigation with visible focus, `prefers-reduced-motion` respected; Lighthouse Accessibility ≥ 90. |
| NFR-04 | Privacy | No phone, address, grades, documents, private repository links or real names of other people are published. |
| NFR-05 | Security | Site is served only over HTTPS; no secrets in the repository; no third-party scripts; external links use `rel="noopener"`. |
| NFR-06 | Performance | First load ≤ 1.5 MB without videos; Lighthouse Performance ≥ 85 on mobile; videos load only on demand. |
| NFR-07 | Maintainability | Content lives only in `js/i18n.js`; CSS uses variables; code follows `AGENTS.md`; README explains run and deploy. |
| NFR-08 | Compatibility | Works in the latest Chrome, Safari, Firefox and on iOS/Android mobile browsers. |
| NFR-09 | Localization | UTF-8; Kazakh-specific letters render correctly; the three versions have the same structure. |

## 8. User stories and acceptance criteria
**US-01 (P1)** As a visitor, I want to choose my language so that I can read the site in Kazakh, Russian or English.
- AC-01 Given I am on any section, When I click "ҚАЗ/РУС/ENG", Then all visible text, the page title and `<html lang>` change to that language without reload.
- AC-02 Given I chose Russian earlier, When I open the site again, Then it opens in Russian.

**US-02 (P1)** As a teacher, I want to see Azat's education so that I can confirm his KBTU major and previous school.
- AC-03 Given I open the menu, When I click "Education", Then the page scrolls to the section with KBTU, major, year and school information.

**US-03 (P1)** As a teacher, I want to see completed subjects with descriptions so that I understand what Azat has learned.
- AC-04 Given I am in the Subjects section, When I read it, Then at least 6 subjects are listed, each with a one-sentence description in the current language.

**US-04 (P1)** As an employer, I want to see real projects so that I can evaluate practical skills.
- AC-05 Given I am in Projects, When I press play on a project video, Then the video opens in a dialog and starts playing; closing the dialog (button, Esc, click outside) stops it and returns focus to the card. _(Revised in iteration 2 after agentic review R-02.)_
- AC-06 Given a project repository is private, When I look at the project card, Then no repository link is shown.

**US-05 (P1)** As a mobile visitor, I want a readable layout and menu so that I can use the site on my phone.
- AC-07 Given a 375 px wide screen, When I open the site, Then there is no horizontal scroll and the burger menu opens and closes all section links.

**US-06 (P2)** As a visitor, I want a clean, comfortable design with light and dark themes so that I can read the site in any conditions.
- AC-08 Given my system uses dark mode, When I open the site, Then it opens in the dark theme; When I press the theme button, Then the theme switches and is remembered on the next visit.
- AC-09 Given my system has "reduce motion" on, When I scroll or switch language/theme, Then no animations are played.

**US-07 (P1)** As a visitor, I want to contact Azat safely so that I can write to him without seeing unnecessary personal data.
- AC-10 Given I am in Contact, When I click the e-mail button, Then my mail app opens with Azat's address, and no phone number or address is shown anywhere on the site.

**US-08 (P2)** As a keyboard or screen-reader user, I want accessible navigation so that I can use the site without a mouse.
- AC-11 Given I use only Tab/Enter, When I move through the page, Then focus is visible and all menu items, language buttons and video controls are reachable.
- AC-12 Given a screen reader, When it reads images, Then each image has meaningful alt text in the current language.

## 9. Prioritized backlog
| Prio | Item | Stories / Req | Iteration |
|---|---|---|---|
| 1 | Page skeleton, 8 semantic sections, header with menu | US-02, FR-01, FR-04 | 1 |
| 2 | i18n dictionaries KK/RU/EN + switcher + memory | US-01, FR-02, FR-03 | 1 |
| 3 | Real content: education, subjects, projects, hobbies, future, contact | US-02, US-03, US-04, US-07 | 1 |
| 4 | Responsive layout + burger menu | US-05, NFR-01 | 1 |
| 5 | Kazakh ornament design system (colours, borders, dividers) | US-06 | 1 (replaced in 2) |
| 6 | Minimal redesign: light/dark theme, progress bar, View Transitions | US-06, FR-11, FR-12 | 2 |
| 7 | Project videos in a dialog (compressed, loaded on demand), copy e-mail | US-04, FR-13, FR-14, NFR-06 | 2 |
| 8 | Accessibility pass, reduced motion, active menu, back to top | US-08, FR-12, NFR-03 | 2 |
| 9 | Deployment to InfinityFree + HTTPS | NFR-05 | 2 |
| 10 | Agentic review fixes, tests, release v1.0 | all | 2 |

## 10. Iterations and supervision checkpoints
| Iteration | Dates | Goal | Result / changes after checkpoint |
|---|---|---|---|
| 0 | 01.12 | Requirements, privacy, design (Checkpoints #01–#02) | Decided: one-page site instead of multi-page (simpler to explain and maintain); no login; sensitive stories omitted (see T2). |
| 1 | 01.12 | Working trilingual prototype with content and Kazakh-ornament scroll scenes (Checkpoint #03) | Prototype worked in all 3 languages, but the full-screen illustrated scenes made the page heavy and distracted from the content. After review I decided to switch to a minimal style. |
| 2 | 06.12 | Minimal modern redesign, media dialog, accessibility, deployment, tests, review (Checkpoints #04–#05) | Removed 8 SVG scenes; added light/dark theme, scroll progress, video dialog, copy e-mail, View Transitions. Owner review: removed the childhood photo and the repeated "From Jailau to Code" tagline, replaced emoji with SVG icons; made a copy of the curator platform with curator-only registration. Second owner review: removed the header logo, switched the palette from steppe gold to meadow green, made the curator repo private and replaced its link with a read-only guest demo (code GUEST2026, fictional data). |
