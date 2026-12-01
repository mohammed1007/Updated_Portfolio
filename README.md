# Mohammed Shaaban — Liquid Glass Portfolio (`mohammedshaaban.online`)

An iOS Liquid Glass inspired personal engineering portfolio built with **React**, **Vite**, **Framer Motion**, and **Lenis** smooth scrolling—configured for **\$0 free hosting** on **GitHub Pages** with a custom Namecheap domain.

## Local Development

```bash
npm install
npm run dev
```

## Customizing Your Content

Edit `src/data/profile.js` to update:
- Your bio, links (`github`, `linkedin`, `x`), and email
- Your real projects, highlights, and tech stack tags
- Your education & experience timeline
- Optional `web3formsKey` (free from web3forms.com) for direct contact form emails
- Optional `cvPdfUrl` (drop your PDF inside `public/` and set `cvPdfUrl: '/Your_CV.pdf'`)

## Deploying to GitHub Pages + Namecheap

1. Create a public GitHub repository (e.g., `mohammedshaaban.online`) and push this folder to the `main` branch.
2. In your GitHub repo: **Settings → Pages → Source: GitHub Actions**.
3. Under **Settings → Pages → Custom domain**, verify `mohammedshaaban.online` (also included in `public/CNAME`) and check **Enforce HTTPS** once DNS updates.
4. In **Namecheap → Domain List → Manage**:
   - Set **Nameservers** to **Namecheap BasicDNS**.
   - In **Advanced DNS**, set:
     - `A` Record (`@`): `185.199.108.153`
     - `A` Record (`@`): `185.199.109.153`
     - `A` Record (`@`): `185.199.110.153`
     - `A` Record (`@`): `185.199.111.153`
     - `CNAME` Record (`www`): `<your-github-username>.github.io.`
