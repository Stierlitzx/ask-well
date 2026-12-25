# Ask Well

A free website for preparing and holding a research interview: https://stierlitzx.github.io/ask-well/

Owner and author: **Serikov Meiirzhan**, Kazakh Ablai Khan University of International Relations and World Languages, Almaty, 2026. Project for the course Planning and Organizing Scientific Research.

Design and development: **Aibek Ayazgaliyev** ([@Stierlitzx](https://github.com/Stierlitzx)).

## What it does

- Guides in five parts, with probes, minutes and drag to reorder. Several guides, copies, undo
- Checks every question for leading, double, closed and academic wording (simple English word rules)
- Finds a format with four questions
- Interview mode: one question on the screen, notes, a clock, sound recording with consent
- Answers side by side, export to Excel (CSV) and Word, print
- Half a page for the methodology chapter from your own numbers
- A guide can be shared as a link; the questions travel inside the address
- Works without the internet after the first visit
- The first page is a 3D scene: a question typed there is written on a cassette and its fault becomes the headline. Phones and browsers without WebGL get still pictures

## How it is made

Plain HTML, CSS and JavaScript on GitHub Pages, with no server, no accounts and no build step. Guides and notes are kept in `localStorage`, sound in `IndexedDB`, only in the browser of the user.

| File | What is inside |
| --- | --- |
| `index.html`, `steps.html`, `samples.html`, `research.html` | Public pages |
| `app.html`, `js/app.js` | The workspace |
| `js/core.js` | Question rules, samples, storage, export |
| `js/land.js`, `js/set.js`, `js/paper.js`, `js/plan.js`, `js/tape.js` | The 3D scene of the first page |
| `3d/` | Models, textures, light and the pictures made from the scene |
| `vendor/three.js` | three.js (MIT) |
| `sw.js` | Work without the internet |

Recorder and cassettes: the Cassette Player model from [Poly Haven](https://polyhaven.com/) (CC0), with the print and colours changed for this site. Surface scans and room light: Poly Haven (CC0). The letters, phone and paper were made for the site in Blender.

Fonts: Google Sans Flex, Golos Text, Roboto Flex and Nanum Pen Script (SIL Open Font License, see `OFL.txt`). Icons: Lucide (ISC).
