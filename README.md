# Warrior Play Design

Marketing site for [Warrior Play Design](https://warriorplaydesign.com) — custom football playbook animation for coaches. Built with [Astro](https://astro.build) as a static site.

## Setup
 
```bash
npm install
cp .env.example .env
```

Set `PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env` (Web3Forms key for `pgumas27@gmail.com`). Never commit `.env`.

## Development

```bash
npm run dev
```

## Build / test

```bash
npm test
npm run check
npm run build
```

Output: `dist/`.

## Deploy (Cloudflare Pages)

1. Connect `benyetra/warriorplaydesign` in Cloudflare Pages.
2. Framework preset **Astro** — build `npm run build`, output `dist`.
3. Env var: `PUBLIC_WEB3FORMS_ACCESS_KEY`.
4. Attach custom domain `warriorplaydesign.com` via Cloudflare DNS (GoDaddy remains registrar only).

## Soft-launch checklist

1. Replace placeholder YouTube IDs in `src/content/portfolio.ts` with Peter’s real animation uploads.
2. Confirm per-play / batch pricing copy with Peter before publishing dollar amounts.
3. Send a real test inquiry and confirm delivery to `pgumas27@gmail.com`.
4. Verify HTTPS on `warriorplaydesign.com`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server |
| `npm run build` | Production static build |
| `npm run preview` | Preview production build |
| `npm run check` | Astro type check |
| `npm run test` | Vitest |
