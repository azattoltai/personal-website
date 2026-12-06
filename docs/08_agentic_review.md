# 08 — Agentic code review (T7)

**Tool:** Claude Code (desktop app), model Claude Opus 5.5, review sub-agent run on 06.12.2026.
**Context given to the agent** (context engineering): repository map, stack, i18n/theme mechanism, `docs/01_requirements.md` (FR/NFR/AC), and the five review dimensions: requirements, security, accessibility, maintainability, privacy. The agent was told not to edit files, to cite `file:line` and to compute contrast numerically.

**Prompt (exact, abridged only in the file list):**
> You are the code reviewer for a student's static personal website (TSIS #01, KBTU Software Engineering). Do NOT edit any files — review only and report. … Review the code against: (1) the requirements in docs/01_requirements.md, (2) security (secrets, external links rel, XSS risks e.g. innerHTML with dictionary values, URL ?lang handling, third-party resources), (3) accessibility (WCAG 2.1 AA basics …), (4) maintainability (duplication, dead code, unused CSS/SVG symbols …), (5) privacy … Verify each claim by reading the actual code (cite file:line). Compute contrast ratios numerically … Return a numbered list of 8–12 findings …

The agent returned 12 findings (R-01 … R-12). I checked each one in the code or in the browser before deciding.

## Decisions

| ID | Finding (short) | Decision | My verification / evidence |
|---|---|---|---|
| R-01 | Menu has 7 links, FR-04 says 8; key `nav.home` unused | **Accepted** | Counted `<li>` in `index.html` = 7. Added "Home" (`#hero`). Burger test T-06 now shows 8 links. |
| R-03 | Privacy text says only the language is stored, but the theme is stored too | **Accepted** | `main.js` writes `localStorage.theme`. Text fixed in KK/RU/EN. |
| R-04 | Hidden "back to top" is still focusable (WCAG 2.4.7) | **Accepted** | Reproduced: `.to-top` had only `opacity:0`. Added `visibility:hidden`; T-12 confirms it is skipped at the top of the page. |
| R-09 | Dead code: `#qoshqar` symbol, `assets/img/qoshqar.svg`, 4 unused i18n keys | **Accepted** | `grep` found no `<use href="#qoshqar">` and no reference to the file after the logo was removed. Deleted symbol, file and keys (now 91 keys × 3 languages, identical sets). |
| R-10 | Comments/AGENTS.md/favicon still describe the old gold palette and logo | **Accepted** | Updated CSS comment, `AGENTS.md`; favicon recoloured to meadow green. |
| R-12 | Hero waits for reveal animation → late LCP | **Accepted** | Lighthouse mobile Performance was **71** (below NFR-06 = 85). After excluding the hero from the reveal: **99–100**, LCP 1.7 s. Also `reducedMotion` is now read on every switch. |
| R-06 | Section numbers read aloud; videos without captions | **Accepted (part)** | Added `aria-hidden="true"` to the decorative numbers. Captions: the promo videos have a short Russian voice-over. I prepared KK/RU/EN WebVTT captions and tested them, but as the site owner I decided not to publish them: the videos are short ads, the same information is written on the project cards in all three languages, and the voice-over is not essential to use the site. Recorded as a known limitation (WCAG 1.2.2) and a possible next improvement. |
| R-07 | Contrast table; comment says 5.3:1 but real value is 5.1:1 | **Accepted** | Recomputed: accent `#047857` on `#f7f7f2` = 5.1:1 (AA). Comment corrected. |
| R-02 | AC-05 says "plays muted inline", code opens a dialog with sound | **Corrected** | The agent suggested `muted = true`. That would hide the sound of the promo videos, and the dialog is the intended design (FR-13, iteration 2). I kept the behaviour and **rewrote AC-05** to match the dialog instead. |
| R-05 | Theme button should expose `aria-pressed`, and `theme-color` should follow a manual theme | **Corrected** | `aria-pressed` with the label "Switch light / dark theme" would be contradictory (the label is an action, not a state), so I did not add it. I kept the second half: `<meta name="theme-color">` is now synced with the chosen theme (T-09). |
| R-08 | Add a Content-Security-Policy, move the inline theme script to a file | **Rejected** | The site has no forms, no third-party scripts and no `innerHTML` (agent confirmed), so the XSS surface is close to zero. The inline script must run before first paint to avoid a theme flash. A meta CSP cannot set `frame-ancestors`, and adding it one day before launch on a host I cannot fully control (InfinityFree may inject its own challenge script) risks a broken site for little gain. Recorded as a next improvement. |
| R-11 | Duplicated dark palette; use `light-dark()`; `.controls` declared 3× | **Rejected (part)** | `light-dark()` is not supported in Safari before 17.5, which breaks NFR-08 for older iPhones. I only merged the `.controls` declarations; the two dark blocks stay because one is for the system preference and one for the manual choice. |

## Summary
- Accepted: **8** (R-01, R-03, R-04, R-06 in part, R-07, R-09, R-10, R-12)
- Corrected: **2** (R-02, R-05)
- Rejected: **2** (R-08, R-11)

The most valuable finding was R-12: it was linked to a real failing non-functional requirement (Lighthouse mobile 71 < 85) that I had not noticed. The agent was wrong when it treated the requirement text as the truth in R-02; there the requirement was outdated, not the code.
