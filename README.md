# Suresh Kanchamreddy — Portfolio

A single-page developer portfolio built with React, Next.js, Tailwind CSS, and Framer Motion — dark-mode-first, glassmorphism UI, blue/purple gradient accents.

## Structure

```
src/
├── app/
│   ├── layout.tsx        # fonts, metadata, theme provider, persistent chrome
│   ├── page.tsx           # section order for the single page
│   └── globals.css        # Tailwind v4 theme tokens + glass/gradient utilities
├── components/
│   ├── layout/             # Navbar, Footer, Loader, ParticlesBackground,
│   │                        # ScrollProgressBar, BackToTop, ThemeProvider
│   ├── sections/           # Hero, About, Education, Skills, Projects,
│   │                        # Experience, Certifications, Interests, Contact
│   └── ui/                 # Reveal (scroll-in animation), SectionHeading
├── data/                   # all real content lives here — edit these, not the components
│   ├── profile.ts           # name, role, tagline, links, resume path, bio
│   ├── education.ts
│   ├── experience.ts
│   ├── certifications.ts
│   ├── skills.ts
│   └── projects.ts
└── lib/
    └── utils.ts            # cn() classname helper
```

## Editing content

Everything text-based lives in `src/data/*.ts` as typed arrays/objects — update those files rather than the components. To add a project, GitHub/live link, education entry, or certification, add an entry to the matching array; the UI picks it up automatically.

`public/resume-ai-ml-engineer.pdf` is the résumé linked from the Hero and navbar — replace it (keeping the filename, or update the path in `profile.ts`) to update the download.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Notes

- Dark mode is the default (`next-themes`, `defaultTheme="dark"`); the navbar toggle switches to light and persists the choice.
- `GithubUrl`/`liveUrl` are `null` for all projects until real repo/demo links are added in `src/data/projects.ts` — until then those buttons render disabled with a "coming soon" tooltip instead of linking to a placeholder.
- The contact form has no backend — submitting opens the visitor's email client with the message pre-filled (`mailto:`), it doesn't send anything server-side.
