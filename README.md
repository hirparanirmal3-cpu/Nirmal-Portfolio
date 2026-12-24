# Nirmal Hirpara — Unity Game Developer Portfolio

Personal portfolio built with **React**, **TypeScript**, **Tailwind CSS**, and **Vite**. Ready to deploy on **Vercel**.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Updating Content & Placeholders

All portfolio text, project details, social URLs, and media paths live in `src/data/portfolioData.ts`:

- **Resume PDF**: Replace `public/resume/Nirmal_Hirpara_Resume.pdf` with your actual resume PDF (or update `SITE_CONFIG.resumeUrl`).
- **Social Links**: Update `SITE_CONFIG.socials.linkedin` and `SITE_CONFIG.socials.github` in `src/data/portfolioData.ts`.
- **Project Thumbnails, Screenshots & Videos**: Place your images/videos in `public/assets/projects/` and update `thumbnailUrl`, `screenshots`, `videoUrl`, and `links` for each project in `PROJECTS`.
