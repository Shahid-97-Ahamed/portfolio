# Ahamed Shahid – Portfolio

My portfolio site: React, TypeScript, React Router and Tailwind CSS (Vite), in English and Japanese.

**Live:** https://ahamed-shahid.vercel.app

## Sections

Navbar (with a mobile menu) · Hero with designation, photo, resume buttons and social links · About ·
Skills (logo grid) · Projects (cards + a details page for each) · Learning line (my unique section,
drawn like a Tokyo train map) · Education · Experience · Blog (3 real stories) · Video resume ·
Contact (email, phone, WhatsApp, email form) · Footer

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Change the content

Everything you can read on the site is in **`src/data.ts`**.

- **Video resume:** upload the video to YouTube, then put its ID in `video.youtubeId`.
- **Learning line:** when you finish a topic, change `currentTopic` to the next topic.
- **Resume:** replace `public/Shahid_Ahamed_Resume.pdf` (keep the same name).
- **Project images:** `public/projects/`.
- **Default language:** `src/LangProvider.tsx` (`return "en"`).

## Folder structure

```
src/
  data.ts            all text, links, projects and blog posts
  main.tsx           pages (routes)
  LangProvider.tsx   English / Japanese switch
  components/        one file per section (Hero, About, Skills, ...)
  pages/             Home, ProjectDetail, BlogPost, NotFound
public/
  profile.jpg, Shahid_Ahamed_Resume.pdf, projects/*.jpg
```

## Deploy

Vercel: import the repo, preset **Vite**, no environment variables needed.
`vercel.json` sends every URL to `index.html`, so `/projects/eventhive` works on reload.
