# InteractUp Reimagined | Team NEXON

Round 1 concept for InteractUp Nexus National Hackathon. This is an independent prototype, not an official InteractUp service.

## Concept

A new audience-first navigation model takes a visitor from their profile to relevant published programme pathways. The editorial visual language uses a warm off-white, deep forest green, muted mint, and amber palette with a custom CSS orbit illustration. The design prioritizes readable typography, clear action labels, mobile-first usability, and meaningful rather than ornamental interactions.

## Local setup

No installation or build process is needed. Open `index.html` in a modern browser, or serve this directory with Python:
```bash
python -m http.server 8080
```
Then visit http://localhost:8080. For browser clipboard and storage APIs, serving over localhost or HTTPS is recommended. The interface has no dependencies, analytics, APIs, or backend.

## Deployment

Deploy these files together to any static hosting provider. For GitHub Pages, publish the source repository, choose Settings > Pages > Deploy from a branch, select the main branch and root directory. Open the resulting public URL and verify all controls. A static site host such as ChatGPT Sites, Cloudflare Pages, or Netlify can also serve the directory root, with no build command and index.html as the entry point. The actual deployment URL and access must be separately verified. Do not claim deployment until it is verified.

## Features and limits

- Five audience pathway controls select a matching initiative filter.
- Initiative explorer with combined role, category and text search, counts, empty state and filter reset.
- Bookmark initiatives on the current device via localStorage; saved state is not synced across devices.
- Thirty-second self-guided speaking practice with changing prompts, timer, and reset. No microphone access, transcription, or automated assessment.
- Collaboration draft builder with required input validation, editable draft, copy and text download. No messages or applications are submitted.
- Responsive layout with mobile menu, keyboard-accessible semantic controls and reduced-motion support.
- Official site, official WhatsApp invitation and LinkedIn links. External links are user-operated.
- No invented active events, registration deadlines, partners, testimonials or statistics. Initiative names are drawn from official sources and descriptions paraphrased. Current availability must be checked officially.

## Technologies and AI use

HTML5, CSS3 (custom properties, Grid, Flexbox and responsive media queries), vanilla JavaScript, Web Storage API, Clipboard API, Blob download and browser timers. ChatGPT/Codex AI assistance was used to understand source content, design and implement the site, create the README and prepare tests. No AI model runs in the website itself. No external assets or third-party libraries are bundled; CSS illustration and typography use local system fonts. Human team members should review and approve all content before submission.

## Sources

- https://interactup.in/ — official programme information, audience pathways and community channels, inspected 27 December 2026.
- https://www.linkedin.com/company/interactup/ — official LinkedIn page.
- https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0 — public invitation linked by the official site.
- https://interactup.in/booth — official speaker booth link.
- https://unstop.com/hackathons/interactup-nexus-national-hackathon-interactup-1828645 — competition description.

See TEST-REPORT.md for executed test results.
