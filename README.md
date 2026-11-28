# Jiya Kumari — Developer Portfolio

Personal portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

No résumé file was present in the supplied project, so it is not fabricated or included. Add the original PDF as `public/resume.pdf` when available; until then, the résumé section explains the omission and provides a contact link instead of broken PDF links.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this project to a Git provider.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the detected Next.js framework and default build settings (`npm run build`).
4. Add `public/resume.pdf` before deployment if the original résumé should be available on the live site.

The GitHub repository cards use GitHub's public user-repositories API at runtime and fall back to the featured repositories if the request is unavailable.
