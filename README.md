# Dineshkumar Portfolio
React, Vite, TypeScript, Tailwind CSS, Framer Motion, Lucide.

## Setup (Node 18+)
1. `npm install`
2. `npm run dev` then open http://localhost:5173
3. Add your email in `src/data.ts`, and your resume as `public/resume/Dineshkumar_AWS_Resume.pdf`

## Production build
1. `npm run build` (output in `dist/`)
2. `npm run preview`

## Push to GitHub
1. Create an empty repo named `portfolio`
2. `git init && git add . && git commit -m "Portfolio" && git branch -M main`
3. `git remote add origin https://github.com/Dineshkumarsenthil/portfolio.git && git push -u origin main`

## Deploy on Vercel
1. Vercel > Add New > Project > import `portfolio`
2. Preset: Vite. Build: `npm run build`. Output: `dist`
3. Deploy

## Structure
`src/data.ts` content, `src/components/` reusable parts, `src/App.tsx` page, `public/` static files.
