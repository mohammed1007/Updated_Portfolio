# Mohammed Shaaban Mahmoud — Redesigned Portfolio

Light editorial portfolio built with **React 19, Vite 6, Tailwind CSS v4, GSAP ScrollTrigger, and Lenis**.

## Local Development
```bash
npm install
npm run dev
```

## Deploying to Vercel & Custom Domain (`mohammedshaaban.online`)
1. Push these files to `mohammed1007/Updated_Portfolio`.
2. In **Vercel**, click **Add New → Project** and import `mohammed1007/Updated_Portfolio` (Vite preset is auto-detected; `vercel.json` handles SPA routing).
3. In **Project Settings → Domains**, add `mohammedshaaban.online` and `www.mohammedshaaban.online`, then update your domain registrar's DNS records as instructed by Vercel (A record `76.76.21.21` / CNAME `cname.vercel-dns.com`).
4. Once your screenshots/videos are ready, drop them into `public/assets/` and set `media: '/assets/<file>'` in `src/data/projects.js`.
