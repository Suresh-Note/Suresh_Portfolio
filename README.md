# Suresh Kanchamreddy — Portfolio

A single-page AI/ML engineering portfolio built with Next.js, React, TypeScript and Tailwind CSS.

## Local development

```bash
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). To check the code and build the static pages, run `npm run lint` and `npm run build`. Run `npm start` to serve the production build.

## Publish a new resume from Windows

1. Double-click **Update Resume.cmd** in this folder. Keep the console open.
2. Select **Choose PDF**, pick the new resume, and use **Preview** to review it.
3. Select **Upload & publish**. Cancel or close the picker to leave the site unchanged.
4. Wait for confirmation that the [live PDF](https://suresh-portfolio-gilt.vercel.app/resume-ai-ml-engineer.pdf) matches the selected file.

The uploader uses Windows PowerShell, Node.js 22 or newer, and Git with write access to this repository. Git may prompt you to sign in. You can choose any PDF filename. The PDF and its history are public on GitHub. Only publish information you want visitors to see.

The script commits only the resume on top of GitHub's latest main branch. Vercel deploys it automatically. If the local checkout has changes, the script leaves them alone. Sync your branch before pushing other work. Repeating an upload with the same file checks the deployment without creating a duplicate commit.

Run `node --test scripts/publish-resume.test.mjs` to test publishing against temporary local repositories.

## Review a resume on the homepage

Open **Resume** beside **View projects**. **Review** opens the published CV. **Upload PDF** selects a PDF up to 25 MB for a private preview. **Download CV** uses the selected file until you discard it or refresh. The footer always links to the public file.

To publish from a browser, expand **Publish this resume**, save the copy as `resume-ai-ml-engineer.pdf` and upload it to the linked GitHub folder using an account with write access. Commit the replacement to `main`. After deployment, **check the live CV** compares the selected PDF with the public file.

## Updating the portfolio

- Edit the profile, experience, skills, education, publications, interests and certifications in `src/data`.
- Each entry in `src/data/projects.ts` supplies a summary, case study, category and links. Categories determine the available filters. Missing demo links are hidden.
- The public CV is stored in `public/resume-ai-ml-engineer.pdf`.
- The research PDF is in `public/IIPEM_583.pdf`. Update the publication links if you rename it.
- The form sends messages to the Formspree endpoint in `src/components/sections/Contact.tsx`. The email and phone links use `src/data/profile.ts`.

## Animation

The hero renders three parametric surfaces in `src/lib/field.ts`. The canvas controller in `src/components/ui/Sculpture.tsx` supports drag rotation, shape selection and playback. It suspends rendering offscreen and starts paused when reduced motion is enabled.

Layout, themes and responsive styles live in `src/app/globals.css` and `src/app/sections.css`. Project illustrations are inline SVGs in `src/components/ui/ProjectArt.tsx`.
