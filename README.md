# Mohammed El Ouazzani · Portfolio

My portfolio brings together ten projects across mobile development, university software, SaaS and 3D games. Each project includes a preview and a description of the work. Public demos are linked where available.

[![Open the live portfolio](./docs/portfolio.jpg)](https://elouazzani.vercel.app/)

[Home](https://elouazzani.vercel.app/) · [Projects](https://elouazzani.vercel.app/work) · [Contact](https://elouazzani.vercel.app/contact) · [GitHub profile](https://github.com/Mohammed-ES)

## Run locally

Use Node.js 22 and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). The portfolio runs without a database or API keys. The contact form validates the input and opens a draft in the visitor’s email app.

## Edit the site

| To change | Start here |
| --- | --- |
| Home page sections and order | [Portfolio.tsx](components/Portfolio.tsx) |
| Introduction and rotating specialties | [Hero.tsx](components/Hero.tsx) |
| Project descriptions, screenshots and demo links | [work.ts](components/work.ts) |
| Skill groups and technology icons | [skills-data.ts](components/skills-data.ts) and [Stack.tsx](components/Stack.tsx) |
| Research, architecture, design and development | [Process.tsx](components/Process.tsx) |
| Contact email | [profile.ts](components/profile.ts) |
| Responsive layout and colors | [globals.css](app/globals.css) |

Place project media in [public/images](public/images) and list the filenames in each project’s `media` field. Keep project IDs stable because the home page and GitHub profile link directly to `/work#id`.

## Check a production build

```sh
npm run build
npm start
```

Check the menu in portrait and landscape, navigate from a project to its details and back, and try the site with reduced motion enabled. The site uses the Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion and Lenis. Vercel deploys the `main` branch.
