# T7. AI workflow log

Tool: **Claude Code** (desktop app, Code tab). Model: **Claude Opus 5.5** (`claude-opus-5-5`).
Full prompts and responses are exported from the Claude Code transcript into `03_AI_Evidence.pdf`; this file keeps the summary and my evaluation.

## Context engineering used
- Gave the agent the two course decks (TSIS #01 brief, Lecture 3 Security) instead of describing the task from memory.
- Answered a structured questionnaire about myself before any code was generated.
- `AGENTS.md` provides scope, forbidden content, structure, commands and acceptance criteria; requirements have stable IDs (FR/NFR/US/AC) that the agent must reference.

## Exchanges
| # | Date | Phase | Prompt (summary; exact text in AI evidence) | Output used | Problems found / my changes | Verification |
|---|---|---|---|---|---|---|
| 1 | 01.12.2026 | Planning | "Read the materials and explain what has to be done in the tasks" (with both .pptx files attached) | Summary of the 8 tasks, submission package, checkpoints, deadline | Lecture 3 has no task — only security theory used later in T6/T7 | Compared with slides 17–53 of TSIS #01 deck |
| 2 | 01.12.2026 | Planning | "Ask me everything about the site — how it works, design, etc., then we make a plan" | Questionnaire; decisions: Claude Code, one-page, Kazakh ornament style, no login | I asked for a simple, explainable structure → one-page instead of multi-page | My own decision |
| 3 | 01.12.2026 | Requirements & design | My full personal information + "let's start" | `01_requirements.md`, `02_content_privacy.md`, `03_design.md`, diagrams, wireframes, README, AGENTS.md | Agent proposed to omit discount trick, scholarship loss and essay writing — **accepted**; confirmed demo data in the video and childhood photo | Checked every content item against my answers |
| 4 | 01.12.2026 | Implementation | "Yes, let's start" (create the GitHub repo and build T4 from AGENTS.md + docs/01–03) | `index.html` (8 sections, 8 SVG scenes), `js/i18n.js`, `js/main.js`, `css/style.css`, compressed videos, favicon | Corner ornaments overlapped the greeting text; mobile menu was semi-transparent over content — both fixed after browser check. Subjects Databases / Calculus / Web Programming descriptions written by AI — **must be confirmed by me** | Checked in browser at 1280×800 and 375×812, all 3 languages, no console errors, no horizontal scroll |
| 5 | 06.12.2026 | Refactoring / redesign | "Let's change the design to a minimal style with modern features" | New `index.html`, `css/style.css`, `js/main.js`: light/dark theme, progress bar, video `<dialog>`, copy e-mail + toast, View Transitions, bento grid | Removed 8 SVG scenes and scene-related sentences in all 3 languages; updated FR-11..FR-14, US-06, AC-08/09, DD-06 | Browser check: 1280×800 + 375×812, KK/RU/EN, dark/light, dialog open/close, no console errors, no horizontal scroll |
| 6 | 06.12.2026 | Implementation + security | "Remove my childhood photo, make a copy of the curator site on GitHub with registration only for curators, remove the repeated 'From Jailau to Code' text, replace stickers with icons" | Site: photo/tagline removed, 5 SVG icons. New public repo `curator-platform`: curator registration (scrypt hash + salt, rate limit 10/15 min, workspace per curator, file isolation, 30-day sessions), login tabs Student / Curator / Registration | Node strip-types rejected a TS parameter property → rewritten as a plain field. Removed real student names, the tutor's name, the hard-coded admin code and the git history before publishing; minimum student code length 6. The guardrail also blocked a push where my AI log quoted the original admin code — removed from the text | API tests: weak password 400, duplicate e-mail 409, wrong password 401, student cannot add students 403, two curators isolated, rate limit 429 after 10 tries, no plain passwords in db.json; UI registration tested in browser |
| 7 | 06.12.2026 | Security review + redesign | "Remove the logo, check GitHub that no secrets or personal info leaked, give the curator site a guest code, make the repo private, only my name on GitHub, change the colour palette" | Secret scan of both repos (no API keys/tokens; personal Gmail found in commit metadata). Read-only guest demo workspace with fictional data, `render.yaml` for Render; repo made private; history rewritten to the noreply e-mail; header logo removed; meadow-green palette (light + dark) | Demo first triggered a 403 toast because client auto-recording tried to write → disabled auto-recording in the demo workspace. The tracked `.claude/launch.json` was removed from history | Demo API: 4 students, ops/files → 403; colour contrast of the new accent checked (≥4.5:1); 3 languages have identical keys |
| 8 | | Testing / debugging | | | | |
| 9 | | Agentic review | | | | |

## Agentic review results
_Filled during iteration 2: at least 3 accepted, 1 corrected and 1 rejected suggestion with reasons._
