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

### Production

Add the same `NEXT_PUBLIC_WEB3FORMS_KEY` in your host’s environment settings (e.g. Vercel), then redeploy.

**Never commit `.env.local` or the real key.**

### Note for handoff agents

Enable the form by obtaining a Web3Forms key for `contact@icfbuild.ca` and setting `NEXT_PUBLIC_WEB3FORMS_KEY` in the environment. Do not invent or hardcode a key in source.
