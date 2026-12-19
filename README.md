# Suresh Kanchamreddy — Portfolio

A single-page AI/ML engineering portfolio built with Next.js, React, TypeScript and Tailwind CSS.

## Local development

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check the code and build the static pages, run `npm run lint` and `npm run build`. Run `npm start` to serve the production build.

## Updating the portfolio

- Edit the profile, experience, skills, education, publications, interests and certifications in `src/data`.
- Each entry in `src/data/projects.ts` supplies a summary, case study, category and links. Categories determine the available filters. Missing demo links are hidden.
- Replace `public/resume-ai-ml-engineer.pdf` to update the downloadable CV. The development footer lets you preview a different PDF for the current session. This does not upload a file.
- The research PDF is in `public/IIPEM_583.pdf`. Update the publication links if you rename it.
- The form sends messages to the Formspree endpoint in `src/components/sections/Contact.tsx`. The email and phone links use `src/data/profile.ts`.

## Animation

The hero renders three parametric surfaces in `src/lib/field.ts`. The canvas controller in `src/components/ui/Sculpture.tsx` supports drag rotation, shape selection and playback. It suspends rendering offscreen and starts paused when reduced motion is enabled.

Layout, themes and responsive styles live in `src/app/globals.css` and `src/app/sections.css`. Project illustrations are inline SVGs in `src/components/ui/ProjectArt.tsx`.
