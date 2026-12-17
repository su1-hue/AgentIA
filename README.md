# Agentia Website

Website for Agentia, built with React, Vite, TypeScript and Tailwind CSS.

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org)
- [Vite 8](https://vite.dev/) (dev server & bundler)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [@google/genai](https://github.com/googleapis/js-genai) (Gemini API)
- Express (server-side helpers)

## Getting Started

**Prerequisite:** Node.js

```bash
npm install
cp .env.example .env.local   # then set GEMINI_API_KEY
npm run dev                  # dev server on http://localhost:3000
```

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server (port 3000)|
| `npm run build`   | Production build to `dist/`          |
| `npm run preview` | Preview the production build         |
| `npm run lint`    | Type-check with `tsc --noEmit`       |
