# Vassili Nakov — Portfolio

Personal bilingual (**French / English**) portfolio built with vanilla HTML, CSS, and JavaScript, hosted on **GitHub Pages**.

**Live site:** [v4ssilin.github.io](https://v4ssilin.github.io)

## Overview

- **Profile:** Computer Science Engineering student at **ENSIMAG (Grenoble INP)** — MMIS track (Mathematical Modeling, Image & Simulation).
- **Content:** Selected engineering projects (with technical case studies), professional experience, academic background, skills, and contact links.
- **Tech stack:** Vanilla HTML5, CSS3 (light/dark adaptive theme), ES Modules JavaScript — zero framework, zero build step.

## Project Structure

```text
├── index.html          # Main page & modal / lightbox markup
├── css/style.css       # Design system, responsive layout & animations
├── js/
│   ├── app.js          # Rendering, filtering, modals & interactions
│   └── i18n.js         # FR / EN translations
├── data/
│   ├── profile.js      # Bio, experience, education & skills (FR / EN)
│   └── projects.js     # Projects & technical case studies (FR / EN)
├── assets/images/      # Project previews, screenshots & media
└── server.mjs          # Minimal local static dev server
```

## Local Development

```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.
