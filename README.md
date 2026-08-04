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

1. Confirm per-play / batch pricing copy with Peter before publishing dollar amounts.
2. Send a real test inquiry and confirm delivery to `pgumas27@gmail.com`.
3. Verify HTTPS on `warriorplaydesign.com` and `www.warriorplaydesign.com`.
4. Submit the sitemap in [Google Search Console](https://search.google.com/search-console): `https://warriorplaydesign.com/sitemap-index.xml`.

## SEO

Ships with:

- Keyword-focused title/description, canonical URL, Open Graph / Twitter cards
- `robots.txt` + Astro-generated sitemap
- JSON-LD for `WebSite`, `ProfessionalService`, `FAQPage`, and portfolio `VideoObject`s
- FAQ section for coach search queries

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server |
| `npm run build` | Production static build |
| `npm run preview` | Preview production build |
| `npm run check` | Astro type check |
| `npm run test` | Vitest |
