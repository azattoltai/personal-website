# 09 — Deployment, launch evidence and reflection (T8)

## Launch record

| Item | Value |
|---|---|
| Public URL | https://azat-toltay-page.gt.tc (InfinityFree free subdomain, free SSL) |
| Repository | https://github.com/azattoltai/personal-website |
| Release tag | `v1.2` (`v1.0` + fix D-11 from the user test; final commit: see `04_Demo.txt`) |
| Launch date | 06.12.2026 |
| Upload method | InfinityFree File Manager → `htdocs/` (contents of `site-upload.zip`: `index.html`, `favicon.svg`, `css/`, `js/`, `assets/`) |
| Related demo | Knowledge & Education guest demo: https://curator-platform-demo.onrender.com (guest code `GUEST2026`, read-only, fictional data) |

### Checks on the deployed site (T-22)
- HTTPS works, Lighthouse "uses HTTPS" passed, no mixed content.
- Lighthouse on the live URL (mobile): Performance 100, Accessibility 100, Best Practices 100, SEO 100 (KK and EN).
- KK / RU / EN switch: `<html lang>`, title, headings and buttons change; Kazakh letters (ә ғ қ ң ө ұ ү һ і) render correctly.
- CSS, JS, photo, posters and both videos return 200; the curator demo link opens and logs in with the guest code.

### Screenshots
`screenshots/desktop-kk.png`, `screenshots/desktop-ru.png`, `screenshots/desktop-en.png` (1440×900), `screenshots/mobile-kk.jpg`, `screenshots/mobile-en.jpg` (Lighthouse mobile emulation) — all taken from the public HTTPS URL.

### Hosting limitations
- InfinityFree shows a JavaScript anti-bot check on the first visit and sets the `__test` cookie (disclosed in the privacy statement). Tools without JavaScript (e.g. `curl`) cannot read the site.
- Free plan: no server-side code is used; daily hit limits apply; files are uploaded manually.
- The curator demo runs on Render's free plan: after ~15 minutes without visitors it sleeps, so the first request can take ~50 s; demo data resets on every redeploy.

### Known limitations
- Promo videos have a short Russian voice-over without captions (owner decision, see R-06).
- No Content-Security-Policy yet (R-08, rejected for this release).

## Reflection

My first prompt was not "make me a website". I gave the agent the two course decks and asked it to explain the assignment and then interview me. That decision shaped everything after it: before any code existed I had requirements with stable IDs, a content inventory where every personal detail was marked public, private or omitted, and an `AGENTS.md` that told the agent what it must never publish. Because of that, the later prompts could be short and still precise — "check this against FR-04" means something.

The biggest change between the first version and the launch was the design. Iteration 1 was a scroll story with eight full-screen Kazakh ornament scenes. It looked rich, but it was heavy, hard to read on a phone, and the ornaments sometimes covered the text. So I asked for a minimal modern style, closer to the restrained reference sites in the brief. The second version kept only what helps the visitor: three languages, a light/dark theme, a clear menu, project videos in a dialog and a one-click e-mail copy. Later I removed my childhood photo, the repeated tagline, the header logo and the stickers, and switched from gold to a green palette. Each of these was my decision; the agent only implemented it.

Privacy turned out to be more work than code. The curator platform I built for a real tutor had real student names and an admin code in its history, so I did not link it. Instead I made a separate copy with curator-only registration, made the repository private, and published only a read-only guest demo with invented data. While checking GitHub I also found that my personal e-mail was visible in commit metadata; I rewrote the history so that only my name and the GitHub noreply address remain.

What I verified myself: every acceptance criterion has a test in `06_tests.md`; I ran Lighthouse locally and on the live URL, checked 320 px and 375 px layouts, keyboard order, the video dialog, language persistence and every external link. A university friend tested the live site on their phone: three of four tasks were easy, but the copy-e-mail button did not work, because their browser has no Clipboard API; I added a fallback. The most useful bugs were not found by reading code: Lighthouse showed mobile Performance 71, which pointed to the hero waiting for its reveal animation; a script found two strings that were never translated; and on the real host I saw that InfinityFree sets a cookie, so the privacy text saying "no cookies" was false.

The agentic review was useful but not automatically right. I accepted eight findings, corrected two and rejected two. In one case the agent treated an outdated acceptance criterion as the truth and wanted to mute the videos; the requirement was wrong, not the code, so I rewrote the criterion.

Remaining limitations are listed above: no captions, no CSP, the curator demo sleeps on the free plan, and the curator demo depends on a free host. The next improvement I would make is a small automated test script (Playwright) that runs the language, menu and dialog checks on every commit, so that regressions like the untranslated strings are caught before deployment instead of after.
