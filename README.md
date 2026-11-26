# ICF Build (icfbuild.ca)

Next.js one-pager for **VB Concrete** — insulated concrete form (ICF) builds at [icfbuild.ca](https://icfbuild.ca).

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Env var names live in [`.env.example`](.env.example).

## Contact form / Web3Forms

The contact form posts to [Web3Forms](https://web3forms.com) and emails submissions to `contact@icfbuild.ca`. It needs a free access key in `NEXT_PUBLIC_WEB3FORMS_KEY`. Without that key, submit shows that the form isn’t configured yet.

### Setup (local)

1. Create a free access key at [web3forms.com](https://web3forms.com) using **`contact@icfbuild.ca`**.
2. Copy `.env.example` → `.env.local`.
3. Set `NEXT_PUBLIC_WEB3FORMS_KEY` to your key (leave the value empty in `.env.example`).
4. Restart the dev server (`npm run dev`).

**Never commit `.env.local` or the real key.**

## Publish / deploy (publishers & grokbots)

Do **not** deploy from this privately shared original as if you own it. Fork first, then deploy from **your** fork.

1. **Fork** this repo into your own GitHub account or org.
2. **Deploy** that fork to your host (e.g. [Vercel](https://vercel.com)) from `main`.
3. **Env:** create a Web3Forms key for `contact@icfbuild.ca`, set `NEXT_PUBLIC_WEB3FORMS_KEY` on the host, redeploy. Do not invent or hardcode a key in source.
4. **DNS:** cut over `www` from Framer (`sites.framer.app`) to the new host. Keep apex → `https://www.icfbuild.ca` (site canonical).
5. **Mailbox:** confirm `contact@icfbuild.ca` receives Web3Forms submissions and mailto.
6. **Smoke:** form submit, contact mailto, `/robots.txt`, `/sitemap.xml`, and that www no longer serves Framer.
