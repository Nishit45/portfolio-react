# Nishit Patel Portfolio (React + Vite)

## Run on your computer

```bash
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173).

## Edit your content

All text (experience, projects, skills, links) is in `src/data.js`. Change it there and the page updates.

## Put it on GitHub

```bash
git init
git add .
git commit -m "React portfolio"
git branch -M main
git remote add origin https://github.com/Nishit45/portfolio.git
git push -u origin main
```

If the repo already has the old `index.html` upload, run `git push -u origin main --force` to replace it.

## Deploy on Vercel

1. Import the `portfolio` repository on vercel.com.
2. Vercel detects Vite by itself. Framework Preset: **Vite**, Build Command: `npm run build`, Output Directory: `dist`.
3. Click Deploy.
