# T2. Content, privacy and ethics

## 1. Content inventory (all items exist in KK / RU / EN)
| ID | Section | Item | Source / owner | KK | RU | EN |
|---|---|---|---|---|---|---|
| C-01 | Hero | Name, title "Information Systems student · future AI engineer", intro | Azat (text), translated with AI, reviewed by Azat | ✓ | ✓ | ✓ |
| C-02 | About | Hometown Zhetisay, interests (series, anime, manga, AI engineering) | Azat | ✓ | ✓ | ✓ |
| C-03 | About | Photo `azat-now.jpg` (current selfie) | Own photo, © Azat; EXIF/GPS removed | alt ✓ | alt ✓ | alt ✓ |
| C-04 | About | Childhood photo — removed in iteration 2 at the owner's request | — | — | — | — |
| C-05 | Education | KBTU, Information Systems, 3rd year | Azat | ✓ | ✓ | ✓ |
| C-06 | Education | School-gymnasium No. 1 named after M. Gorky, Zhetisay, 2024, graduated with honours (red certificate) | Azat | ✓ | ✓ | ✓ |
| C-07 | Subjects | Statistics, Databases, Algorithms & Data Structures, Calculus, Principles of Programming, Web Development — with "what I learned" | Azat's own words, edited | ✓ | ✓ | ✓ |
| C-08 | Projects | SlideCraft — presentation studio site + Telegram bot; video `SlideCraft-promo.mp4`; public link slide-craft.infinityfreeapp.com | Azat's project and video | ✓ | ✓ | ✓ |
| C-09 | Projects | Knowledge & Education — platform for curators: students, schedule, payments, homework; video `KandE.mp4`; read-only **guest demo** https://curator-platform-demo.onrender.com (guest code GUEST2026, fictional students, changes are rejected by the server); the source repo is private | Azat's project and video; data in the video is demo data (confirmed by Azat 01.12.2026) | ✓ | ✓ | ✓ |
| C-10 | Hobbies | Series, anime, manga, comics; plays ukulele and bayan | Azat | ✓ | ✓ | ✓ |
| C-11 | Activities | Small trade business (snacks, goods from China), presentation design service, concert volunteering | Azat | ✓ | ✓ | ✓ |
| C-12 | Future | Plans to become an AI engineer | Azat | ✓ | ✓ | ✓ |
| C-13 | Contact | KBTU e-mail `a_toltay@kbtu.kz`, GitHub `github.com/azattoltai`, privacy statement | Azat | ✓ | ✓ | ✓ |
| C-14 | All | SVG icons (sun, moon, play, copy, arrow) and the qoshqar-müiz ornament logo | Original SVG created in this repo with Claude Code; MIT | — | — | — |
| C-15 | All | Fonts | System font stack (no external fonts) | — | — | — |

No external icons, stock photos, certificates or third-party media are used.

## 2. Classification of personal details
| Detail | Decision | Reason |
|---|---|---|
| First and last name | Public | Needed for identity of the portfolio |
| Hometown (city level: Zhetisay) | Public | General, part of the story |
| University, major, year | Public | Required content |
| School name and graduation year, "with honours" | Public | Required content; honours is an achievement, not a grade list |
| Current photo | Public | Own photo, owner agrees; metadata stripped |
| Childhood photo | Omitted | Removed in iteration 2 — owner decided not to publish it |
| KBTU e-mail | Public | Contact method required; university address, not personal |
| GitHub profile | Public | Professional link |
| Interests and hobbies | Public | Required content |
| Phone number, home address, ID number, date of birth | Omitted | Private identifiers — forbidden by the brief |
| Grades, GPA, scholarship status (lost in 1st semester) | Omitted | Grades and financial-academic status must not be published |
| How first-order discounts were obtained in the snack business (new accounts/numbers) | Omitted | Breaks store terms; publishing it would be unethical and harmful to reputation |
| Writing essays/reports for other students | Omitted | Could be academic dishonesty; only presentation design is mentioned |
| Name of the tutor who uses Knowledge & Education, students' names | Omitted | Other people's data; no permission |
| Links to private repositories, admin codes | Omitted | Security. Instead a separate copy (`curator-platform`, private repo) was made without real student names, the tutor's name and the hard-coded admin code; visitors see only a read-only guest demo with invented data. Commit metadata uses the GitHub noreply e-mail instead of the personal Gmail. |
| Telegram / Instagram personal accounts | Private | Not needed; e-mail and GitHub are enough |

## 3. Permissions for other people
- No photos of other people are used.
- The tutor and students of Knowledge & Education are not named. The promo video contains only demo names (Timur, Anna, Aruzhan) — confirmed as demo data by Azat on 01.12.2026.
- Concerts where Azat volunteered are mentioned without artist names or photos.

## 4. Privacy and ethical risk assessment
| Risk | Description | Likelihood / impact | Mitigation |
|---|---|---|---|
| Oversharing | Too many personal details (city, school, photos) make the owner easy to track | Medium / Medium | City-level only; no address, phone, date of birth; photo metadata removed |
| Copyright | Using images, icons, music or fonts without a licence | Low / High | Only own photos and videos; illustrations drawn as original SVG; system fonts |
| False claims | AI may "improve" the biography with invented achievements or numbers | Medium / High | AGENTS.md forbids invented facts; every sentence checked by Azat against this inventory |
| Bias in generated text | AI text can be generic, over-praising or culturally stereotyped (e.g. exotic clichés about Kazakh life) | Medium / Medium | Neutral, first-person tone; Azat reviews the Kazakh scenes for respectful and accurate depiction |
| Translation errors | Machine translation may change meaning or sound unnatural in Kazakh | Medium / Medium | Azat (native Kazakh and Russian speaker) reviews all strings |
| Account security | GitHub, InfinityFree, e-mail accounts could be compromised | Low / High | Strong unique passwords + 2FA; FTP credentials never committed; no passwords in the submission |
| Spam | Public e-mail can attract spam | Medium / Low | University e-mail with filtering; no personal address |
| Third-party data | Project videos may show other people's data | Low / Medium | Demo data only; private repo links hidden |

## 5. Contact method
A `mailto:a_toltay@kbtu.kz` button and a GitHub link. There is no contact form, so the site stores no visitor data and needs no server-side processing.

## 6. Privacy statement (shown on the site)
> This website has no analytics or forms and does not collect any visitor data. It sets no cookies itself; the free host (InfinityFree) adds one technical cookie, __test, for bot protection. The selected language and theme are stored only in your browser (localStorage). Photos and texts belong to Azat Toltay and may not be reused without permission.

_Update 06.12.2026 (T-22): on the deployed site the host sets the `__test` cookie (InfinityFree anti-bot check); the statement was corrected in all three languages instead of claiming "no cookies"._
