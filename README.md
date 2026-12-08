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

## Certificates
Gallery images live in `public/certs/` as `<id>.webp` (full size) and `<id>-thumb.webp` (about 720 px wide).
To add one, export both sizes and add an entry to `CERT_GALLERY` in `src/data/portfolioData.js`.

## Link-preview image
`public/og-preview.png` is generated from `og/og.html`. To regenerate it after editing that file, run:
```
"C:/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --hide-scrollbars --window-size=1200,630 --virtual-time-budget=6000 --screenshot="public/og-preview.png" "file:///<full path>/og/og.html"
```

## Features
- Bold, dark-only design: gradient accents, glow and a cursor spotlight on cards
- Live GitHub section: contribution heatmap and top repos, loaded in the browser and cached per visit
- Certificate gallery with category filters and a full-screen viewer (arrow keys to browse)
- Animated before/after benchmark charts for each case study
- Expandable "engineering notes" for each project
- Ctrl/⌘ + K command menu
- "Ask about me" AI chat
- Résumé picker with three role-specific PDFs
