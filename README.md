# Piyush Kumar Singh — Portfolio v3

A complete redesign of the portfolio site, built with React and Vite. The styling is plain CSS with no framework.

## Run locally
```
npm install
npm run dev
```

## Update content
All text lives in `src/data/portfolioData.js`: profile, experience, projects (including the
`bench` before/after numbers that drive the charts), skills, achievements and certifications.
The "/now" card is at the top of `src/components/Hero.jsx`.

## Deploy (Vercel)
Point the Vercel project at this folder (Root Directory = `portfolio-v3`). Keep the `GROQ_API_KEY`
environment variable so the "Ask about me" chat (`api/chat.js`) works. Without it, the chat falls back to built-in answers.

## Features
- Light and dark themes (follows the system setting by default)
- Animated before/after benchmark charts for each case study
- Expandable "engineering notes" for each project
- Ctrl/⌘ + K command menu
- "Ask about me" AI chat
- Résumé picker with three role-specific PDFs
