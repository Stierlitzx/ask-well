# Ask Well

A free website for preparing and holding a research interview: https://stierlitzx.github.io/ask-well/

Owner and author: **Serikov Meiirzhan**, Kazakh Ablai Khan University of International Relations and World Languages, Almaty, 2026. Project for the course Planning and Organizing Scientific Research.

## What it does

- Guides in five parts, with probes, minutes and drag to reorder. Several guides, copies, undo
- Checks every question for leading, double, closed and academic wording (simple English word rules)
- Finds a format with four questions
- Interview mode: one question on the screen, notes, a clock, sound recording with consent
- Answers side by side, export to Excel (CSV) and Word, print
- Half a page for the methodology chapter from your own numbers
- A guide can be shared as a link; the questions travel inside the address
- Works without the internet after the first visit

## How it is made

Plain HTML, CSS and JavaScript on GitHub Pages, with no server, no accounts and no build step. Guides and notes are kept in `localStorage`, sound in `IndexedDB`, only in the browser of the user.

| File | What is inside |
| --- | --- |
| `index.html`, `steps.html`, `samples.html`, `research.html` | Public pages |
| `app.html`, `js/app.js` | The workspace |
| `js/core.js` | Question rules, samples, storage, export |
| `sw.js` | Work without the internet |

Fonts: Golos Text, Bricolage Grotesque and Roboto Flex (SIL Open Font License, see `OFL.txt`). Icons: Lucide (ISC). Photo of the recorder: [Unsplash](https://unsplash.com/photos/EaebUAbTzBc), retouched.
