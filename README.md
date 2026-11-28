# Jiya Kumari — Developer Portfolio

Personal portfolio built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

The original résumé PDF is available at `public/resume.pdf`. The navigation and hero download buttons, résumé preview, and résumé section all use this file.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this project to a Git provider.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the detected Next.js framework and default build settings (`npm run build`).
4. Keep `public/resume.pdf` committed so the résumé download and preview are available after deployment.

The GitHub repository cards use GitHub's public user-repositories API at runtime and fall back to the featured repositories if the request is unavailable.
