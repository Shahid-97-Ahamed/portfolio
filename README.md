# Ahamed Shahid – Portfolio

My portfolio site. Built with React, TypeScript and Tailwind CSS (Vite).

## Run on your computer

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Change the content

All text (projects, skills, history, contact) is in **`src/data.ts`**.
Each text has a Japanese (`ja`) and English (`en`) version.

- Add your photo: put `profile.jpg` in the `public` folder, then set `photo: "/profile.jpg"` in `src/data.ts`.
- Add a project: copy one block in the `projects` list and change it. The first project is shown large.

## Folder structure

```
src/
  data.ts          all the text on the site
  App.tsx          page layout + language switch
  index.css        colors and font
  components/
    Header.tsx     top bar and 日本語/EN buttons
    Profile.tsx    履歴書-style profile at the top
    About.tsx      self introduction and strengths
    Projects.tsx   projects
    Learning.tsx   what I'm learning now
    Skills.tsx     skills
    History.tsx    work and education tables
    Contact.tsx    contact links
    Section.tsx    shared section heading
```

## Deploy

Push to GitHub, then on Vercel: Add New → Project → import this repo → Deploy.
No settings or environment variables are needed.
