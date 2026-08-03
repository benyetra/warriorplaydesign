# Warrior Play Design

Marketing site for Warrior Play Design, built with [Astro](https://astro.build) as a static site.

## Setup

```bash
npm install
```

Copy the environment template and add your Web3Forms access key:

```bash
cp .env.example .env
```

Create a Web3Forms access key for `pgumas27@gmail.com` at [web3forms.com](https://web3forms.com), then set `PUBLIC_WEB3FORMS_ACCESS_KEY` in `.env`.

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

Production output is written to `dist/`.

## Deploy (Cloudflare Pages)

1. Connect the GitHub repository in Cloudflare Pages.
2. Use the **Astro** framework preset (build command: `npm run build`, output directory: `dist/`).
3. Add the environment variable `PUBLIC_WEB3FORMS_ACCESS_KEY` with the same value as in `.env`.
4. Deploy; Pages will serve the static files from `dist/`.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the dev server |
| `npm run build` | Production static build |
| `npm run preview` | Preview the production build locally |
| `npm run check` | Run Astro type checking |
| `npm run test` | Run Vitest unit tests |
