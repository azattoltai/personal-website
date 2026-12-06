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
| 6 | | Testing / debugging | | | | |
| 7 | | Agentic review | | | | |

## Agentic review results
_Filled during iteration 2: at least 3 accepted, 1 corrected and 1 rejected suggestion with reasons._
