# Bhumika's portfolio ♡

A scrapbook-style portfolio with a pile of project cards you can fling, stickers you can peel off, a mouse trail and a doodle pad. There's a secret level too.

**Live:** https://bhumikau1605.github.io/

Built with React, Vite, Tailwind CSS and Motion.

## Run it

```bash
npm install
npm run dev
```

## Update it

| To change | Edit |
| --- | --- |
| The featured projects in the card pile | `src/data/projects.js` |
| The "Wait, there's more!" wall | `src/data/moreProjects.js`, plus a screenshot named after the project's `id` in `public/projects/more/` |
| Quick facts | `src/components/QuickFacts.jsx` |
| The Comma and MindMitra demos | `public/demos/` (built apps). Steps to rebuild them are in `tools/` |
| CV | `public/resume.pdf` |

## Publish it

Every push to `main` builds the site and publishes it to GitHub Pages (see `.github/workflows/deploy.yml`).
